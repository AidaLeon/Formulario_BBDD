import { createClient } from "@supabase/supabase-js";

const supabaseUrl="https://ojtmkbrxyegdxxlskeup.supabase.co";
const supabaseKey="sb_publishable_Gc84IYwMxDwZIE2vIsMzoA_RVEXNZSB";

export const supabase = createClient(supabaseUrl, supabaseKey);