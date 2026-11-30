CREATE OR REPLACE FUNCTION public.get_public_asset(_code text)
RETURNS TABLE (name text, description text, quantity integer)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT a.name, a.description, a.quantity FROM public.assets a WHERE a.code = _code LIMIT 1 $$;
REVOKE ALL ON FUNCTION public.get_public_asset(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_asset(text) TO anon, authenticated;