import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://zrtjcqvlemwihwdjsxxl.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6Ijc1YzUxM2IyLTY3ZTQtNDY5Ny1iZjU5LTM4ZTY3MzUwMmJkNCJ9.eyJwcm9qZWN0SWQiOiJ6cnRqY3F2bGVtd2lod2Rqc3h4bCIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzY3NDE0OTE2LCJleHAiOjIwODI3NzQ5MTYsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.cbw99Uo9MtfV7PRXrTtypaDbwIXBe-gagj2HvyFjzEA';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };