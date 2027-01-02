CREATE OR REPLACE FUNCTION public.cerrar_bolo(_bolo_id uuid)
RETURNS integer
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
DECLARE
  _setlists uuid[];
  _period uuid;
  _n integer;
BEGIN
  IF NOT private.has_admin_power(auth.uid()) THEN
    RAISE EXCEPTION 'Solo un administrador puede cerrar un bolo' USING ERRCODE = '42501';
  END IF;

  UPDATE public.bolos
     SET saved_at = now(), archived = true
   WHERE id = _bolo_id AND saved_at IS NULL
  RETURNING setlist_ids INTO _setlists;

  IF NOT FOUND THEN
    RETURN -1;
  END IF;

  SELECT id INTO _period
    FROM public.reset_periods
   WHERE scope = 'arreglo' AND ended_at IS NULL
   ORDER BY started_at DESC
   LIMIT 1;

  IF _period IS NULL THEN
    INSERT INTO public.reset_periods (scope) VALUES ('arreglo') RETURNING id INTO _period;
  END IF;

  INSERT INTO public.play_events (scope, arrangement_id, period_id, created_by)
  SELECT 'arreglo', si.arrangement_id, _period, auth.uid()
    FROM public.setlist_items si
   WHERE si.setlist_id = ANY (_setlists) AND si.arrangement_id IS NOT NULL;

  GET DIAGNOSTICS _n = ROW_COUNT;
  RETURN _n;
END;
$$;

REVOKE ALL ON FUNCTION public.cerrar_bolo(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.cerrar_bolo(uuid) TO authenticated;