ALTER POLICY "Allow public read access to cms_pages"
ON public.cms_pages
TO anon, authenticated
USING (published IS TRUE);