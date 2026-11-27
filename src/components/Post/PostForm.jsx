import { useEffect, useMemo, useRef } from "react";
import { useForm, Controller, useWatch } from "react-hook-form";
import { ImagePlus, X, FileText, Send } from "lucide-react";

import RichTextEditor from "@/components/Editor/RichTextEditor";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const categories = [
  "Technology",
  "Programming",
  "Web Development",
  "Artificial Intelligence",
  "Career",
  "Other",
];

const emptyPost = {
  title: "",
  excerpt: "",
  category: "",
  content: "",
  featuredImage: null,
};

const generateSlug = (title) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};

function PostForm({
  initialValues = emptyPost,
  onSubmit,
  isSubmitting = false,
  mode = "create",
}) {
  const fileInputRef = useRef(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: initialValues,
  });

  const featuredImage = useWatch({
    control,
    name: "featuredImage",
  });

  const title = useWatch({
    control,
    name: "title",
    defaultValue: "",
  });

  const excerpt = useWatch({
    control,
    name: "excerpt",
    defaultValue: "",
  });

  useEffect(() => {
    reset(initialValues);
  }, [initialValues, reset]);

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setValue("featuredImage", file, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const imagePreview = useMemo(
    () =>
      featuredImage instanceof File
        ? URL.createObjectURL(featuredImage)
        : featuredImage,
    [featuredImage],
  );

  useEffect(() => {
    return () => {
      if (featuredImage instanceof File && imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [featuredImage, imagePreview]);

  const handleFormSubmit = (data, status = "public") => {
    const payload = {
      ...data,
      status,
    };

    if (mode === "create") {
      payload.slug = generateSlug(data.title);
    }

    payload.publishedAt = status === "public" ? new Date().toISOString() : null;
    
    console.log("Form submitted with data:", payload);
    onSubmit(payload);
  };

  return (
    <form
      onSubmit={handleSubmit((data) => handleFormSubmit(data, "public"))}
      className="mx-auto w-full max-w-5xl space-y-8"
    >
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">
          WORKSPACE / ARTICLES
        </p>

        <h1 className="text-3xl font-bold tracking-tight">
          {mode === "edit" ? "Edit article" : "Create an article"}
        </h1>

        <p className="text-sm text-muted-foreground">
          {mode === "edit"
            ? "Make changes to your article."
            : "Turn your ideas into something worth sharing."}
        </p>
      </div>

      {/* Basic details */}
      <section className="space-y-6 rounded-xl border bg-card p-5 sm:p-7">
        <div className="space-y-1">
          <h2 className="font-semibold">Article details</h2>
          <p className="text-sm text-muted-foreground">
            Give your article a title and a short introduction.
          </p>
        </div>

        <div className="space-y-2">
          <label htmlFor="title" className="text-sm font-medium">
            Title
          </label>

          <Input
            id="title"
            placeholder="Give your article a title..."
            className="h-12 text-base"
            disabled={mode === "edit"}
            {...register("title", {
              required: "Please enter an article title.",
              maxLength: {
                value: 120,
                message: "Title cannot exceed 120 characters.",
              },
            })}
          />
          {title && (
            <p className="mt-2 text-sm text-muted-foreground">
              Slug: <span className="font-medium">{generateSlug(title)}</span>
            </p>
          )}
          {errors.title && (
            <p className="text-sm text-destructive">{errors.title.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="excerpt" className="text-sm font-medium">
            Excerpt
          </label>

          <Textarea
            id="excerpt"
            placeholder="Write a short introduction to your article..."
            rows={3}
            {...register("excerpt", {
              required: "Please enter an excerpt.",
              maxLength: {
                value: 300,
                message: "Excerpt cannot exceed 300 characters.",
              },
            })}
          />

          <div className="flex justify-between gap-2">
            {errors.excerpt ? (
              <p className="text-sm text-destructive">
                {errors.excerpt.message}
              </p>
            ) : (
              <span className="text-xs text-muted-foreground">
                A short description displayed with your article.
              </span>
            )}
            <span className="text-xs text-muted-foreground">
              {excerpt?.length || 0}/300
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Category</label>

          <Controller
            name="category"
            control={control}
            rules={{ required: "Please select a category." }}
            render={({ field }) => (
              <Select value={field.value || ""} onValueChange={field.onChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a category" />
                </SelectTrigger>

                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />

          {errors.category && (
            <p className="text-sm text-destructive">
              {errors.category.message}
            </p>
          )}
        </div>
      </section>

      {/* Featured image */}
      <section className="space-y-5 rounded-xl border bg-card p-5 sm:p-7">
        <div className="space-y-1">
          <h2 className="font-semibold">Featured image</h2>
          <p className="text-sm text-muted-foreground">
            Choose an image that represents your article.
          </p>
        </div>

        {imagePreview ? (
          <div className="relative overflow-hidden rounded-lg border">
            <img
              src={imagePreview}
              alt="Article preview"
              className="aspect-video max-h-80 w-full object-cover"
            />

            <Button
              type="button"
              variant="destructive"
              size="icon"
              className="absolute right-3 top-3"
              onClick={() => {
                setValue("featuredImage", null, {
                  shouldDirty: true,
                  shouldValidate: true,
                });

                if (fileInputRef.current) {
                  fileInputRef.current.value = "";
                }
              }}
            >
              <X className="size-4" />
            </Button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex min-h-48 w-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed p-6 text-center transition-colors hover:border-primary hover:bg-muted/40"
          >
            <div className="rounded-full bg-muted p-4">
              <ImagePlus className="size-7 text-muted-foreground" />
            </div>

            <div>
              <p className="text-sm font-medium">Click to upload an image</p>
              <p className="mt-1 text-xs text-muted-foreground">
                PNG, JPG or WEBP
              </p>
            </div>
          </button>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={handleImageChange}
        />
      </section>

      {/* Article content */}
      <section className="space-y-5 rounded-xl border bg-card p-5 sm:p-7">
        <div className="space-y-1">
          <h2 className="font-semibold">Article content</h2>
          <p className="text-sm text-muted-foreground">
            This is where your story comes to life.
          </p>
        </div>

        <Controller
          name="content"
          control={control}
          rules={{
            validate: (value) =>
              value?.replace(/<[^>]*>/g, "").trim().length > 0 ||
              "Article content cannot be empty.",
          }}
          render={({ field }) => (
            <RichTextEditor
              content={field.value || ""}
              onChange={field.onChange}
            />
          )}
        />

        {errors.content && (
          <p className="text-sm text-destructive">{errors.content.message}</p>
        )}
      </section>

      {/* Actions */}
      <div className="flex flex-col-reverse justify-end gap-3 border-t pt-6 sm:flex-row">
        <Button
          type="button"
          variant="outline"
          disabled={isSubmitting}
          onClick={() => {
            handleSubmit((data) => handleFormSubmit(data, "private"));
          }}
        >
          <FileText className="mr-2 size-4" />
          Save draft
        </Button>

        <Button type="submit" disabled={isSubmitting}>
          <Send className="mr-2 size-4" />
          {isSubmitting ? "Saving..." : mode === "edit" ? "Update" : "Publish"}
        </Button>
      </div>
    </form>
  );
}

export default PostForm;
