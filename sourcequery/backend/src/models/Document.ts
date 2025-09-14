import { SupabaseClient } from '@supabase/supabase-js';

export interface IDocument {
  id: string;
  user_id: string;
  title: string;
  sourceType: 'pdf' | 'text' | 'docx' | 'markdown' | 'web';
  path?: string;
  status: 'processing' | 'ready' | 'failed';
  vectorNamespace?: string;
  createdAt: Date;
  meta?: Record<string, any>;
}

export async function createDocument(supabase: SupabaseClient, data: Omit<IDocument, 'id' | 'createdAt'>): Promise<IDocument> {
  const { data: doc, error } = await supabase
    .from('documents')
    .insert({
      user_id: data.user_id,
      title: data.title,
      source_type: data.sourceType,
      path: data.path,
      status: data.status,
      vector_namespace: data.vectorNamespace,
      meta: data.meta,
    })
    .select()
    .single();

  if (error) throw error;
  return {
    id: doc.id,
    user_id: doc.user_id,
    title: doc.title,
    sourceType: doc.source_type,
    path: doc.path,
    status: doc.status,
    vectorNamespace: doc.vector_namespace,
    meta: doc.meta,
    createdAt: new Date(doc.created_at),
  };
}

export async function updateDocumentStatus(supabase: SupabaseClient, id: string, status: IDocument['status']): Promise<IDocument> {
  const { data: doc, error } = await supabase
    .from('documents')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return {
    id: doc.id,
    user_id: doc.user_id,
    title: doc.title,
    sourceType: doc.source_type,
    path: doc.path,
    status: doc.status,
    vectorNamespace: doc.vector_namespace,
    meta: doc.meta,
    createdAt: new Date(doc.created_at),
  };
}