import { useEffect, useMemo, useState, useRef } from "react";
import { parseFeaturedImage } from "@/lib/imagePosition";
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
  featuredImage: "",
  imagePositionX: 50,
  imagePositionY: 50,
};

function normalizeInitialPost(values = emptyPost) {
  const { url, x, y } = parseFeaturedImage(values?.featuredImage);
  return {
    ...emptyPost,
    ...values,
    featuredImage: url,
    imagePositionX: values?.imagePositionX ?? x,
    imagePositionY: values?.imagePositionY ?? y,
  };
}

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
  const previewRef = useRef(null);
  const previewImageRef = useRef(null);
  const dragRef = useRef(null);

  const normalizedInitialValues = useMemo(
    () => normalizeInitialPost(initialValues),
    [initialValues],
  );

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: normalizedInitialValues,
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

  const imagePositionX = useWatch({
    control,
    name: "imagePositionX",
    defaultValue: 50,
  });

  const imagePositionY = useWatch({
    control,
    name: "imagePositionY",
    defaultValue: 50,
  });

  useEffect(() => {
    reset(normalizedInitialValues);
  }, [normalizedInitialValues, reset]);

  const [filePreviewUrl, setFilePreviewUrl] = useState(null);

  useEffect(() => {
    return () => {
      if (filePreviewUrl) {
        URL.revokeObjectURL(filePreviewUrl);
      }
    };
  }, [filePreviewUrl]);

  const imagePreview =
    featuredImage instanceof File ? filePreviewUrl : featuredImage || null;

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFilePreviewUrl(URL.createObjectURL(file));
    setValue("featuredImage", file, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("imagePositionX", 50, { shouldDirty: true });
    setValue("imagePositionY", 50, { shouldDirty: true });
  };

  const handleRemoveImage = () => {
    setFilePreviewUrl(null);
    setValue("featuredImage", "", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("imagePositionX", 50, { shouldDirty: true });
    setValue("imagePositionY", 50, { shouldDirty: true });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handlePointerDown = (event) => {
    if (event.target.closest("button")) return;
    if (!previewRef.current || !previewImageRef.current) return;

    event.currentTarget.setPointerCapture(event.pointerId);

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      positionX: imagePositionX,
      positionY: imagePositionY,
    };
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    const image = previewImageRef.current;
    const container = previewRef.current;

    if (!image.naturalWidth || !image.naturalHeight) return;

    if (!drag || drag.pointerId !== event.pointerId || !image || !container) {
      return;
    }

    const rect = container.getBoundingClientRect();

    // Calculate how large the image becomes with object-fit: cover.
    const scale = Math.max(
      rect.width / image.naturalWidth,
      rect.height / image.naturalHeight,
    );

    const renderedWidth = image.naturalWidth * scale;
    const renderedHeight = image.naturalHeight * scale;

    const overflowX = renderedWidth - rect.width;
    const overflowY = renderedHeight - rect.height;

    // Convert pointer movement into object-position percentages.
    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;

    const nextX =
      overflowX > 0 ? drag.positionX - (deltaX / overflowX) * 100 : 50;

    const nextY =
      overflowY > 0 ? drag.positionY - (deltaY / overflowY) * 100 : 50;

    setValue("imagePositionX", Math.max(0, Math.min(100, nextX)), {
      shouldDirty: true,
    });

    setValue("imagePositionY", Math.max(0, Math.min(100, nextY)), {
      shouldDirty: true,
    });
  };

  const handlePointerUp = (event) => {
    if (dragRef.current?.pointerId === event.pointerId) {
      dragRef.current = null;
    }
  };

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
          <div className="space-y-3">
            <div
              ref={previewRef}
              className="relative aspect-16/7 w-full cursor-grab touch-none select-none overflow-hidden rounded-lg border active:cursor-grabbing"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <img
                ref={previewImageRef}
                src={imagePreview}
                alt="Featured image positioning preview"
                draggable={false}
                className="pointer-events-none h-full w-full object-cover"
                style={{
                  objectPosition: `${imagePositionX}% ${imagePositionY}%`,
                }}
              />

              {/* Remove image */}
              <Button
                type="button"
                variant="destructive"
                size="icon"
                onClick={handleRemoveImage}
                className="absolute right-3 top-3 z-20 size-9 rounded-full bg-red-600 text-white shadow-lg hover:bg-red-700"
              >
                <X className="size-4" />
                <span className="sr-only">Remove featured image</span>
              </Button>

              {/* Drag hint */}
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1.5 text-xs text-white backdrop-blur-sm">
                Drag to reposition
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-muted-foreground">
                Position: {Math.round(imagePositionX)}% horizontal,{" "}
                {Math.round(imagePositionY)}% vertical
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setValue("imagePositionX", 50, { shouldDirty: true });
                  setValue("imagePositionY", 50, { shouldDirty: true });
                }}
              >
                Reset position
              </Button>
            </div>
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
            validate: (value) => {
              const hasText = value?.replace(/<[^>]*>/g, "").trim().length > 0;
              const hasMedia = /<(img|video|iframe|hr)\b/i.test(value || "");
              return hasText || hasMedia || "Article content cannot be empty.";
            },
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
          onClick={handleSubmit((data) => handleFormSubmit(data, "private"))}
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
