import { createClient } from "@supabase/supabase-js";

const URL = "https://dpdkqftposjgqvslfmxz.supabase.co";
const API_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRwZGtxZnRwb3NqZ3F2c2xmbXh6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTEyMTg5ODAsImV4cCI6MjA2Njc5NDk4MH0.Gtul0T3d-bHlvUdnAJQLM6hurPE1sxs0XLSeyg8xxy8";

export const supabase = createClient(URL, API_KEY);