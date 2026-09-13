declare module '@active-design' {
  import type { DesignHomeComponent } from './designs/types';

  const Home: DesignHomeComponent;
  export default Home;
}

declare module '@design-registry' {
  export { designRegistry } from './designs/registry';
}
