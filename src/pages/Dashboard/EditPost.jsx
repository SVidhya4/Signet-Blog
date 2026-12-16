import PostForm from "@/components/Post/PostForm";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import postService from "@/appwrite/post";
import { storageService } from "@/appwrite/storage";
import { withImagePosition } from "@/lib/imagePosition";
import { useParams, useNavigate } from "react-router-dom";
import toast from "@/lib/toast";

function EditPost() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const user = useSelector((state) => state.auth.userData);
  const profile = useSelector((state) => state.auth.profileData);
  const { id } = useParams();

  const {
  data: post,
  isPending: isLoading,
  isError,
  error,
} = useQuery({
  queryKey: ["post", id],
  queryFn: () => postService.getPost(id),
  enabled: !!id,
});

  const { mutate, isPending } = useMutation({
    mutationFn: async (data) => {
      if (!user?.$id) {
        throw new Error("You must be signed in to update this post.");
      }

      const { imagePositionX, imagePositionY, ...postFields } = data;
      const oldFileId = storageService.extractFileIdFromUrl(
        post?.featuredImage,
      );

      let uploadedFileId = null;
      let baseImageUrl = postFields.featuredImage || "";

      if (postFields.featuredImage instanceof File) {
        const uploaded = await storageService.uploadFile(
          postFields.featuredImage,
        );
        uploadedFileId = uploaded.$id;
        baseImageUrl = storageService.getFileView(uploaded.$id);
      }

      const nextFeaturedImage = withImagePosition(
        baseImageUrl,
        imagePositionX,
        imagePositionY,
      );
      const nextFileId = storageService.extractFileIdFromUrl(nextFeaturedImage);

      try {
        const updatedPost = await postService.updatePost({
          ...postFields,
          $id: post.$id,
          featuredImage: nextFeaturedImage,
          author: profile?.name || user.name || post.author,
        });

        // Only delete the old file if the image was replaced or removed
        if (oldFileId && oldFileId !== nextFileId) {
          await storageService.deleteFile(oldFileId).catch(() => {});
        }

        return updatedPost;
      } catch (err) {
        if (uploadedFileId) {
          await storageService.deleteFile(uploadedFileId).catch(() => {});
        }
        throw err;
      }
    },
    onError: (err) => {
      toast.error("Couldn't update your article.");
      console.error("Error updating post:", err);
    },
    onSuccess: (updatedPost) => {
      toast.success(
        updatedPost.status === "private"
          ? "Draft updated successfully!"
          : "Article updated successfully!",
      );
      queryClient.invalidateQueries({ queryKey: ["post", id] });
      queryClient.invalidateQueries({ queryKey: ["posts", user?.$id] });
      navigate(`/post/${updatedPost.$id}/${updatedPost.slug}`);
    },
  });

  if (!id) {
    return <div className="p-8 text-center">Invalid article URL.</div>;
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
        <h2 className="text-lg font-semibold">Couldn't load this article</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {error?.message || "Something went wrong. Please try again."}
        </p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-lg font-semibold">Article not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The article may have been deleted or the URL may be incorrect.
        </p>
      </div>
    );
  }

  if (user?.$id && post.userId !== user.$id) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-lg font-semibold">Unauthorized</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          You don&apos;t have permission to edit this article.
        </p>
      </div>
    );
  }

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