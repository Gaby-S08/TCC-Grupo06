ALTER TABLE public.assets ADD COLUMN created_by_profile_id text REFERENCES public.profiles(id);
COMMENT ON COLUMN public.assets.created_by_profile_id IS 'Original registering profile; null for legacy assets whose creator was not recorded.';
CREATE OR REPLACE FUNCTION public.track_asset_creator() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$ BEGIN IF TG_OP = 'INSERT' THEN NEW.created_by_profile_id := public.current_profile_id(); ELSE NEW.created_by_profile_id := OLD.created_by_profile_id; END IF; RETURN NEW; END $$;
REVOKE ALL ON FUNCTION public.track_asset_creator() FROM PUBLIC;
CREATE TRIGGER track_asset_creator BEFORE INSERT OR UPDATE ON public.assets FOR EACH ROW EXECUTE FUNCTION public.track_asset_creator();