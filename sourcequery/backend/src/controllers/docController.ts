import { Request, Response } from 'express';
import { supabasePublic } from '../lib/supabase';
import { createDocument, updateDocumentStatus } from '../models/Document';
import { extractTextFromPdf } from '../utils/pdfParser';
import { generateEmbedding } from '../Core/llmConnector';
import { log } from '../utils/logger';

export async function uploadDoc(req: Request & { userId?: string }, res: Response) {
  const file = (req as any).file as Express.Multer.File | undefined;
  const { title, text } = req.body;
  log(`Uploading document for user: ${req.userId}, file: ${file?.originalname}`);

  try {
    if (!req.userId) return res.status(401).json({ error: 'Unauthorized' });

    const sourceType = file ? 'pdf' : 'text';
    const doc = await createDocument(supabasePublic, {
      user_id: req.userId,
      title: title ?? (file?.originalname ?? 'Untitled'),
      sourceType,
      path: file?.path,
      status: 'processing',
    });

    const content = file ? await extractTextFromPdf(file.path) : String(text ?? '');
    const namespace = `u:${req.userId}:d:${doc.id}`;
    const chunks = content.match(/[\s\S]{1,800}/g) || [];

    // Generate embeddings asynchronously
    const vectorInserts = await Promise.all(
      chunks.map(async (t, i) => ({
        document_id: doc.id,
        user_id: req.userId,
        content: t,
        metadata: {
          docId: doc.id,
          source: file?.originalname ?? 'text',
          page: i + 1,
        },
        embedding: await generateEmbedding(t),
      }))
    );

    const { error: insertError } = await supabasePublic.from('document_vectors').insert(vectorInserts);
    if (insertError) {
      log(`Failed to insert vectors: ${insertError.message}`);
      return res.status(500).json({ error: 'Failed to process document vectors' });
    }

    const updatedDoc = await updateDocumentStatus(supabasePublic, doc.id, 'ready');
    await supabasePublic.from('documents').update({ vector_namespace: namespace }).eq('id', doc.id);

    res.json({ id: doc.id, status: updatedDoc.status, title: doc.title });
  } catch (err: any) {
    log(`Unexpected error in uploadDoc: ${err.message}`);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function listDocs(req: Request & { userId?: string }, res: Response) {
  log(`Listing documents for user: ${req.userId}`);

  try {
    const { data, error } = await supabasePublic
      .from('documents')
      .select('*')
      .eq('user_id', req.userId)
      .order('created_at', { ascending: false });

    if (error) {
      log(`Error listing documents: ${error.message}`);
      return res.status(500).json({ error: 'Something went wrong' });
    }

    res.json(
      data.map(doc => ({
        id: doc.id,
        user_id: doc.user_id,
        title: doc.title,
        sourceType: doc.source_type,
        path: doc.path,
        status: doc.status,
        vectorNamespace: doc.vector_namespace,
        meta: doc.meta,
        createdAt: new Date(doc.created_at),
      }))
    );
  } catch (err: any) {
    log(`Unexpected error in listDocs: ${err.message}`);
    res.status(500).json({ error: 'Internal server error' });
  }
}