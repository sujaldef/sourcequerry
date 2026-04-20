import { Request, Response } from 'express';
import { supabaseAdmin, supabasePublic } from '../lib/supabase';
import { createUserProfile, getUser } from '../models/User';
import { log } from '../utils/logger';

export async function signup(req: Request, res: Response) {
  const { email, password, name, persona } = req.body;
  log(`Signup attempt for email: ${email}`);

  try {
    // Create user via admin API (bypasses confirmation and RLS)
    const { data: authData, error: authError } = await supabaseAdmin.auth.signUp({
      email,
      password,
      options: { data: { name, persona } },
    });

    if (authError || !authData.user) {
      log(`Signup error: ${authError?.message}`);
      return res.status(409).json({ error: authError?.message || 'Signup failed' });
    }

    // Create or update user profile
    await createUserProfile(supabasePublic, authData.user.id, { email, name, persona });

    // Immediately sign in with admin API to get token (bypasses confirmation)
    const { data: sessionData, error: sessionError } = await supabaseAdmin.auth.signInWithPassword({
      email,
      password,
    });
    if (sessionError || !sessionData.session) {
      log(`Session error after signup: ${sessionError?.message}`);
      return res.status(500).json({ error: 'Session creation failed' });
    }

    const user = await getUser(supabasePublic, authData.user.id);

    res.json({
      token: sessionData.session.access_token,
      user: { id: user.id, email: user.email, name: user.name, persona: user.persona },
    });
  } catch (err: any) {
    log(`Unexpected signup error: ${err.message}`);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  log(`Login attempt for email: ${email}`);

  try {
    // Use admin API for login to bypass confirmation and coercion issues
    const { data, error } = await supabaseAdmin.auth.signInWithPassword({ email, password });
    if (error || !data.session) {
      log(`Login error: ${error?.message}`);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = await getUser(supabasePublic, data.user.id);

    res.json({
      token: data.session.access_token,
      user: { id: user.id, email: user.email, name: user.name, persona: user.persona },
    });
  } catch (err: any) {
    log(`Unexpected login error: ${err.message}`);
    res.status(500).json({ error: 'Internal server error' });
  }
}

export async function me(req: Request & { userId?: string }, res: Response) {
  log(`Fetching user details for userId: ${req.userId}`);

  try {
    if (!req.userId) return res.status(401).json({ error: 'Unauthorized' });
      
    const user = await getUser(supabasePublic, req.userId);
    if (!user) return res.status(404).json({ error: 'Not found' });

    res.json({ id: user.id, email: user.email, name: user.name, persona: user.persona });
  } catch (err: any) {
    log(`Unexpected me error: ${err.message}`);
    res.status(500).json({ error: 'Internal server error' });
  }
}