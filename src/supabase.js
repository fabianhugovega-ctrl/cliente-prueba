import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://uryvsnqujphracnwwhte.supabase.co'
const supabaseKey = 'sb_publishable_VpK7STlZnszQywfCYSyM5w_jIXCmAQM'

export const supabase = createClient(supabaseUrl, supabaseKey)
