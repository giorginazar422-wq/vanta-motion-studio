ALTER TABLE public.reservations DROP CONSTRAINT reservations_date_check;
CREATE FUNCTION public.validate_reservation_date() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ BEGIN IF NEW.date<CURRENT_DATE THEN RAISE EXCEPTION 'Choose today or a future date'; END IF; RETURN NEW; END $$;
CREATE TRIGGER validate_vanta_reservation_date BEFORE INSERT OR UPDATE OF date ON public.reservations FOR EACH ROW EXECUTE FUNCTION public.validate_reservation_date();
DROP POLICY "Admin reservations" ON public.reservations; DROP POLICY "Read own reservations" ON public.reservations; DROP POLICY "Create own request" ON public.reservations;
CREATE POLICY "Read reservations" ON public.reservations FOR SELECT TO authenticated USING(user_id=(select auth.uid()) OR (select public.has_role((select auth.uid()),'admin')));
CREATE POLICY "Create reservations" ON public.reservations FOR INSERT TO authenticated WITH CHECK((user_id=(select auth.uid()) AND status='requested') OR (select public.has_role((select auth.uid()),'admin')));
CREATE POLICY "Admin update reservations" ON public.reservations FOR UPDATE TO authenticated USING((select public.has_role((select auth.uid()),'admin'))) WITH CHECK((select public.has_role((select auth.uid()),'admin')));
CREATE POLICY "Admin delete reservations" ON public.reservations FOR DELETE TO authenticated USING((select public.has_role((select auth.uid()),'admin')));
ALTER POLICY "Admin messages" ON public.contact_submissions USING((select public.has_role((select auth.uid()),'admin')));