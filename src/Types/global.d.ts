// Allow importing CSS files (global side-effect imports)
declare module '*.css';
declare module '*.scss';

// Allow importing CSS Modules (objects)
declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module '*.module.scss' {
  const classes: { readonly [key: string]: string };
  export default classes;
}
