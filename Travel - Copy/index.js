const express=require('express');
const(createClient)=require('@supabase/supabase-js').createClient;
const cors=require('cors');
const { createClient } = require('@supabase/supabase-js');
const app=express();
app.use(cors());
app.use(express.json());
const supabase=createClient('https://mxybsidjrrlvooggxgxy.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14eWJzaWRqcnJsdm9vZ2d4Z3h5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ4OTEyMjMsImV4cCI6MjA3MDQ2NzIyM30.l-kK3798JZcwXxOVrgemHWLKH3T5LgLwDOkbSifsRwc')