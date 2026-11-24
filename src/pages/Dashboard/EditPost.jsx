import PostForm from "@/components/Post/PostForm";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import postService from "@/appwrite/post";
import { useParams, useNavigate } from "react-router-dom";
import toast from "@/lib/toast";

function EditPost() {
  // const authStatus = useSelector((state) => state.auth.status);
  const user = useSelector((state) => state.auth.profileData);
  const navigate = useNavigate();

  const queryClient = useQueryClient();

  const {mutate, isPending} = useMutation({
    mutationFn: async (data) => {
      return postService.updatePost({
        ...data,
        author: user.name,
      });
    },
    onError: (error) => {
      toast.error("Couldn't update your article.");
      console.error("Error Updating post:", error);
    },
    onSuccess: (updatedPost) => {
      toast.success("Article updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["post", slug] });
      queryClient.invalidateQueries({ queryKey: ["posts", user?.$id] });
      navigate(`/post/${updatedPost.slug}`);
    },
  });
  // TODO: Retrieve the article using the slug from the URL.
  // TODO: Show a loader while the article is being retrieved.
  const { slug } = useParams();

  const { data: post,
  isPending: isLoading,
  isError,
  error, } = useQuery({
    queryKey: ["post", slug],
    queryFn: () => postService.getPost(slug),
    enabled: !!slug,
  });

  // const handleUpdate = async (data) => {
    // TODO:
    // 1. Compare existing and updated image values.
    // 2. Upload a new featured image if necessary.
    // 3. Call postService.updatePost().
    // 4. Handle success and errors.
  //   mutation.mutate(formData);
  //   console.log("Update article:", data);
  // };

  if (!slug) {
  return (
    <div className="p-8 text-center">
      Invalid article URL.
    </div>
  );
}

if (isLoading) {
  return (
    <div className="p-8 text-center text-muted-foreground">
      Loading article...
    </div>
  );
}

if (isError) {
  return (
    <div className="p-8 text-center">
      <h2 className="text-lg font-semibold">
        Couldn't load this article
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {error?.message || "Something went wrong. Please try again."}
      </p>
    </div>
  );
}

if (!post) {
  return (
    <div className="p-8 text-center">
      <h2 className="text-lg font-semibold">
        Article not found
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        The article may have been deleted or the URL may be incorrect.
      </p>
    </div>
  );
}

//   const initialValues = useMemo(() => ({
//   title: post.title || "",
//   excerpt: post.excerpt || "",
//   category: post.category || "",
//   content: post.content || "",
//   featuredImage: post.featuredImage || null,
// }), [post]);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <PostForm
        mode="edit"
        initialValues={post}
        onSubmit={(formData) => mutate(formData)}
        isSubmitting={isPending}
      />
    </div>
  );
}

export default EditPost;
