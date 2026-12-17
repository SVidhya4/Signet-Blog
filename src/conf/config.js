function requireEnv(key) {
  const value = import.meta.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return String(value);
}

const config = {
  appwriteUrl: requireEnv("VITE_APPWRITE_URL"),
  appwriteProjectId: requireEnv("VITE_APPWRITE_PROJECT_ID"),
  appwriteDatabaseId: requireEnv("VITE_APPWRITE_DATABASE_ID"),
  appwritePostsTableId: requireEnv("VITE_APPWRITE_POSTS_TABLE_ID"),
  appwriteArticleLikesTableId: requireEnv("VITE_APPWRITE_ARTICLE_LIKES_TABLE_ID"),
  appwriteCommentsTableId: requireEnv("VITE_APPWRITE_COMMENTS_TABLE_ID"),
  appwriteUsersTableId: requireEnv("VITE_APPWRITE_USERS_TABLE_ID"),
  appwriteBucketId: requireEnv("VITE_APPWRITE_BUCKET_ID"),
};

export default config;