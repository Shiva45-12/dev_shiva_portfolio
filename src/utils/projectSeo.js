/* global process */

export const slugifyProject = (value) =>
  String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const getProjectSlug = (project) =>
  slugifyProject(project.slug || project.title || project.name) ||
  `project-${project._id || project.id || 'portfolio'}`;

export const isPublishedProject = (project) =>
  !project.status || project.status === 'Published';

export const optimizeCloudinaryUrl = (url, width = 800) => {
  if (typeof url !== 'string' || !url.includes('res.cloudinary.com') || !url.includes('/image/upload/')) {
    return url;
  }
  if (/\/image\/upload\/[^/]*(f_auto|q_auto)/.test(url)) {
    return url;
  }
  return url.replace('/image/upload/', `/image/upload/f_auto,q_auto,w_${width}/`);
};

export const resolveProjectImage = (project) => {
  const cloudinaryImage = project.cloudinaryImage;
  if (typeof cloudinaryImage === 'string' && /^https?:\/\//i.test(cloudinaryImage)) {
    return optimizeCloudinaryUrl(cloudinaryImage);
  }

  const image = typeof project.image === 'object' ? project.image?.src : project.image;
  const raw = image || project.localImage || '';
  if (typeof raw === 'string' && /^https?:\/\//i.test(raw)) {
    return optimizeCloudinaryUrl(raw);
  }

  const backendBase =
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, '') || 'http://localhost:5001';
  const localImage =
    project.localImage || (typeof raw === 'string' && raw.startsWith('/uploads') ? raw : '');

  if (localImage.startsWith('/uploads')) {
    return `${backendBase}${localImage}`;
  }
  if (typeof raw === 'string' && raw.length > 0) {
    if (raw.startsWith('/projects/') || raw.startsWith('/assets/')) return raw;
    return `/assets/${raw.replace(/^\//, '')}`;
  }

  return '/hero-light-bg.jpg';
};
