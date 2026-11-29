export type HealthTarget = {
  label: string;
  url: string;
  link: string;
  linkLabel: string;
  timeoutMs: number;
};

export type Service = {
  name: string;
  role: string;
  host: string;
  url: string;
};

export type Project = {
  name: string;
  kind: string;
  url: string;
};

export const site = {
  name: 'Marceau B',
  handle: 'msoso38',
  host: 'server.marceaub.lat',
  domain: 'www.marceaub.lat',
  canonical: 'https://www.marceaub.lat',
  description:
    "Live status, self-hosted services, and projects from Marceau B's home server at server.marceaub.lat.",
  refreshMs: 30_000,
  health: {
    host: {
      label: 'Host',
      url: 'https://server.marceaub.lat/status',
      link: 'https://server.marceaub.lat/status',
      linkLabel: 'Open host status',
      timeoutMs: 6_000,
    } satisfies HealthTarget,
    grafana: {
      label: 'Grafana',
      url: 'https://grafana.marceaub.lat/api/health',
      link: 'https://grafana.marceaub.lat',
      linkLabel: 'Open Grafana',
      timeoutMs: 6_000,
    } satisfies HealthTarget,
  },
  services: [
    {
      name: 'Grafana',
      role: 'Metrics and dashboards',
      host: 'grafana.marceaub.lat',
      url: 'https://grafana.marceaub.lat',
    },
    {
      name: 'Jellyfin',
      role: 'Media library',
      host: 'jellyfin.marceaub.lat',
      url: 'https://jellyfin.marceaub.lat',
    },
    {
      name: 'Dispatcharr',
      role: 'Live TV and stream sources',
      host: 'dispatcharr.marceaub.lat',
      url: 'https://dispatcharr.marceaub.lat',
    },
    {
      name: 'AIOStreams',
      role: 'Stream addon for Stremio',
      host: 'aiostreams.marceaub.lat',
      url: 'https://aiostreams.marceaub.lat',
    },
    {
      name: 'PufferPanel',
      role: 'Game server control',
      host: 'pufferpanel.marceaub.lat',
      url: 'https://pufferpanel.marceaub.lat',
    },
    {
      name: 'Dockge',
      role: 'Docker stack manager',
      host: 'dockge.marceaub.lat',
      url: 'https://dockge.marceaub.lat',
    },
    {
      name: 'ntfy',
      role: 'Push notifications',
      host: 'ntfy.marceaub.lat',
      url: 'https://ntfy.marceaub.lat',
    },
  ] satisfies Service[],
  projects: [
    {
      name: 'Vitrax Project',
      kind: 'Project',
      url: 'https://github.com/msoso38/vitrax.project',
    },
    {
      name: 'Arexio Launcher',
      kind: 'Launcher',
      url: 'https://github.com/msoso38/arexio',
    },
    {
      name: 'Arexio Texture Pack',
      kind: 'Minecraft resource pack',
      url: 'https://github.com/msoso38/Texture_Pack',
    },
  ] satisfies Project[],
  // Add real server photos here when they exist. Keep the section hidden until then.
  gallery: [] as { title: string; description: string; src: string; alt: string }[],
};
