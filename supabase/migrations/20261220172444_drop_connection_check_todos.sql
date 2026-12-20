-- Remove temporary connection verification table after live smoke test succeeded.
drop table if exists public.todos;
