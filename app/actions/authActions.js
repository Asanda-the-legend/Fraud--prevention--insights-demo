"use server";

import { supabaseServer } from "@/utils/supabaseServer";

export async function signUp(email, password) {
  const { data, error } = await supabaseServer.auth.signUp({ email, password });
  if (error) throw new Error(error.message);
  return data.user;
}

export async function signIn(email, password) {
  const { data, error } = await supabaseServer.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw new Error(error.message);
  return data.user;
}

export async function signOut() {
  const { error } = await supabaseServer.auth.signOut();
  if (error) throw new Error(error.message);
  return true;
}