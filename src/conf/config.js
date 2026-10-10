const config = {
    appwriteUrl: String(import.meta.env.VITE_APPWRITE_URL),
    appwriteProjectId: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    appwriteDatabaseId: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),

    appwriteArticlesTableId: String(
        import.meta.env.VITE_APPWRITE_ARTICLES_TABLE_ID
    ),

    appwriteArticleLikesTableId: String(
        import.meta.env.VITE_APPWRITE_ARTICLE_LIKES_TABLE_ID
    ),

    appwriteCommentsTableId: String(
        import.meta.env.VITE_APPWRITE_COMMENTS_TABLE_ID
    ),

    appwriteUsersTableId: String(
        import.meta.env.VITE_APPWRITE_USERS_TABLE_ID
    ),

    appwriteBucketId: String(import.meta.env.VITE_APPWRITE_BUCKET_ID),
};

export default config;