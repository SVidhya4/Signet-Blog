import PostForm from "@/components/Post/PostForm";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import postService from "@/appwrite/post";
import { useNavigate } from "react-router-dom";
import toast from "@/lib/toast";

function CreatePost() {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.userData);

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: async (data) => {
      return postService.createPost({
        ...data,
        userId: user.$id,
        author: user.name,
      });
    },
    onError: (error) => {
      toast.error("Couldn't publish your article.");
      console.error("Error creating post:", error);
    },
    onSuccess: (createdPost) => {
      console.log("Post created successfully:", createdPost);
      toast.success("Article published successfully!");
      queryClient.invalidateQueries({ queryKey: ["posts", user?.$id] });
      navigate(`/post/${createdPost.$id}/${createdPost.slug}`);
    },
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <PostForm
        mode="create"
        onSubmit={(formData) => mutate(formData)}
        isSubmitting={isPending}
      />
    </div>
  );
}

export default CreatePost;
