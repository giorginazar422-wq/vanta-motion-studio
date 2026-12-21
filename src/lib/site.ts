// Where the site is served from. The Lovable build serves from "/" with CDN media and its own
// backend routes; the GitHub Pages build serves static files from a repository subpath, with media
// copied next to the pages and backend routes reached on the published Lovable address.
type MediaAsset={url:string;original_filename:string};
const mediaBase=import.meta.env['VITE_MEDIA_BASE'] as string|undefined;
const apiBase=((import.meta.env['VITE_API_BASE'] as string|undefined)??'').replace(/\/$/,'');
export const staticHost=Boolean(mediaBase);
export function withBase(path:string){return `${import.meta.env.BASE_URL.replace(/\/$/,'')}/${path.replace(/^\//,'')}`;}
export function mediaUrl(asset:MediaAsset){return mediaBase?`${mediaBase}${asset.original_filename}`:asset.url;}
export function apiUrl(path:string){return `${apiBase}${path}`;}
