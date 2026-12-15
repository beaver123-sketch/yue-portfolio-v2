import type { NextConfig } from 'next';
const config: NextConfig = {
  async redirects() {
    return [{source:'/workspace/:path*', destination:'https://yue-studio.zhangyue08177798283.chatgpt.site/workspace/:path*',permanent:false}];
  }
};
export default config;
