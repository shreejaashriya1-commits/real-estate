import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://dicvudufenegbymhzaaw.supabase.co";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpY3Z1ZHVmZW5lZ2J5bWh6YWF3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4Mzc4MDU1MywiZXhwIjoyMDk5MzU2NTUzfQ.NP3JV9gURuN9oe6QPjxsRD5oyBNNIplqeiArjaZn8FY";
const supabase = createClient(supabaseUrl, supabaseKey);

async function testAuth() {
  console.log("Testing SignUp...");
  const rnd = Math.random().toString(36).substring(7);
  const email = `testuser_${rnd}@haven.com`;
  
  const { data, error } = await supabase.auth.signUp({
    email,
    password: "Password1!",
    options: { data: { full_name: "Test Auth", role: "buyer" } }
  });

  if (error) {
    console.error("SignUp Error:", error);
  } else {
    console.log("SignUp Success:", data.user?.id);
    
    const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password: "Password1!",
    });
    if (signInError) console.error("SignIn Error:", signInError);
    else console.log("SignIn Success:", signInData.user?.id);
  }
}

testAuth();
