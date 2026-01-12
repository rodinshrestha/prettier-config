/**
 * Base Prettier configuration
 */
declare module '@rodinshrestha/prettier-config' {
  import { Config } from 'prettier';
  const config: Config;
  export = config;
}

/**
 * Prettier configuration for React projects
 * - Import sorting with React-first order
 * - Tailwind CSS class sorting
 */
declare module '@rodinshrestha/prettier-config/react' {
  import { Config } from 'prettier';
  const config: Config;
  export = config;
}

/**
 * Prettier configuration for Next.js projects
 * - Optimized for Next.js imports
 * - Tailwind CSS class sorting
 */
declare module '@rodinshrestha/prettier-config/next' {
  import { Config } from 'prettier';
  const config: Config;
  export = config;
}

/**
 * Prettier configuration for React Native projects
 * - React Native specific import order
 * - Expo and React Navigation support
 */
declare module '@rodinshrestha/prettier-config/react-native' {
  import { Config } from 'prettier';
  const config: Config;
  export = config;
}

/**
 * Prettier configuration for Laravel projects
 * - Blade template support
 * - Vue/Inertia.js import order
 * - PHP and JavaScript formatting
 */
declare module '@rodinshrestha/prettier-config/laravel' {
  import { Config } from 'prettier';
  const config: Config;
  export = config;
}

/**
 * Prettier configuration for Vanilla JavaScript projects
 * - Simple import sorting
 * - No framework-specific rules
 */
declare module '@rodinshrestha/prettier-config/vanilla' {
  import { Config } from 'prettier';
  const config: Config;
  export = config;
}

/**
 * Prettier configuration for WordPress projects
 * - WordPress coding standards (4 spaces)
 * - Block editor compatibility
 */
declare module '@rodinshrestha/prettier-config/wordpress' {
  import { Config } from 'prettier';
  const config: Config;
  export = config;
}
