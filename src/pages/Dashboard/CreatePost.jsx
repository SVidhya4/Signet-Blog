import PostForm from "@/components/Post/PostForm";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import postService from "@/appwrite/post";
import { storageService } from "@/appwrite/storage";
import { withImagePosition } from "@/lib/imagePosition";
import { useNavigate } from "react-router-dom";
import toast from "@/lib/toast";

function CreatePost() {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.userData);
  const profile = useSelector((state) => state.auth.profileData);

  const queryClient = useQueryClient();

const { mutate, isPending } = useMutation({
    mutationFn: async (data) => {
      if (!user?.$id) {
        throw new Error("You must be signed in to create a post.");
      }

      const { imagePositionX, imagePositionY, ...postFields } = data;
      let uploadedFileId = null;
      let baseImageUrl = postFields.featuredImage || "";

      if (postFields.featuredImage instanceof File) {
        const uploaded = await storageService.uploadFile(
          postFields.featuredImage,
        );
        uploadedFileId = uploaded.$id;
        baseImageUrl = storageService.getFileView(uploaded.$id);
      }

      const featuredImage = withImagePosition(
        baseImageUrl,
        imagePositionX,
        imagePositionY,
      );

      try {
        return await postService.createPost({
          ...postFields,
          featuredImage,
          userId: user.$id,
          author: profile?.name || user.name || "Writer",
        });
      } catch (err) {
        if (uploadedFileId) {
          await storageService.deleteFile(uploadedFileId).catch(() => {});
        }
        throw err;
      }
    },
    onError: (error) => {
      toast.error("Couldn't publish your article.");
      console.error("Error creating post:", error);
    },
    onSuccess: (createdPost) => {
      toast.success(
        createdPost.status === "private"
          ? "Draft saved successfully!"
          : "Article published successfully!",
      );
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
