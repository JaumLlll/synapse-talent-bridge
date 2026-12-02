# Architecture rules
- Company leads are submitted through the company-request edge function into a service-role-only RLS table; this prevents public access to customer details.
- Validate company requests with matching Zod schemas in the browser and edge function; never rely on browser validation alone.
- Repeated card groups use the shared cards-row layout, preserving one horizontal row with local scrolling on small screens.
- Hero mascot images use CDN asset pointers and a reduced-motion-aware crossfade; keep uploaded binaries out of the repository.