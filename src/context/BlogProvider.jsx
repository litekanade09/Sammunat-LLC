import { BlogContext, BlogData } from "./Context";

export const BlogProvider = ({ children }) => {
  return <BlogContext.Provider value={BlogData}>{children}</BlogContext.Provider>;
};

