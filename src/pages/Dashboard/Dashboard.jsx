// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { useSelector } from "react-redux";
// import { FileText, FilePenLine, Globe, Plus, PenLine, Eye } from "lucide-react";

// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { postService } from "@/appwrite/post";
// import { useQuery } from "@tanstack/react-query";
// import PostCard from "@/components/Post/PostCard";

// function Dashboard() {
//   const [activeFilter, setActiveFilter] = useState("all");

//   const authStatus = useSelector((state) => state.auth.status);
//   const user = useSelector((state) => state.auth.userData);
//   const profile = useSelector((state) => state.auth.profileData);

//   const displayName = profile?.name || user?.name || "Writer";

//   const initials = displayName
//     .trim()
//     .split(/\s+/)
//     .map((word) => word[0])
//     .join("")
//     .slice(0, 2)
//     .toUpperCase();

//   const {
//     data: posts = [],
//     isLoading,
//     isError,
//     error,
//   } = useQuery({
//     queryKey: ["recentPosts", user?.$id],
//     queryFn: () => postService.getPostsByAuthor(user.$id),
//     enabled: authStatus === "authenticated" && !!user?.$id,
//   });

//   // Post statistics
//   const publishedPosts = posts.filter((post) => post.status === "public");

//   const draftPosts = posts.filter((post) => post.status === "draft");

//   const stats = [
//     {
//       label: "Total articles",
//       value: posts.length,
//       icon: FileText,
//     },
//     {
//       label: "Published",
//       value: publishedPosts.length,
//       icon: Globe,
//     },
//     {
//       label: "Drafts",
//       value: draftPosts.length,
//       icon: FilePenLine,
//     },
//     {
//       label: "Total views",
//       value: user.views,
//       icon: Eye,
//     },
//   ];

//   // Filter articles
//   const filteredPosts =
//     activeFilter === "published"
//       ? publishedPosts
//       : activeFilter === "drafts"
//         ? draftPosts
//         : posts;

//   const filters = [
//     { label: "All", value: "all", count: posts.length },
//     {
//       label: "Published",
//       value: "published",
//       count: publishedPosts.length,
//     },
//     { label: "Drafts", value: "drafts", count: draftPosts.length },
//   ];

//   return (
//     <div className="mx-auto w-full max-w-7xl space-y-8 p-4 sm:p-6 lg:p-8">
//       {/* Welcome */}
//       <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
//         <div className="space-y-2">
//           <p className="text-sm font-medium text-muted-foreground">
//             YOUR WORKSPACE
//           </p>

//           <h1 className="text-3xl font-bold tracking-tight">
//             Welcome back, {displayName.split(" ")[0]}!
//           </h1>

//           <p className="text-sm text-muted-foreground">
//             Here's what's happening with your writing.
//           </p>
//         </div>

//         <Button className="shrink-0">
//           <Link to="/dashboard/create">
//             <Plus className="mr-2 size-4" />
//             Create post
//           </Link>
//         </Button>
//       </section>

//       {/* Author profile */}
//       <Card>
//         <CardContent className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
//           <Avatar className="size-20">
//             <AvatarImage src={profile?.avatar || undefined} alt={displayName} />
//             <AvatarFallback className="text-xl">
//               {initials || "U"}
//             </AvatarFallback>
//           </Avatar>

//           <div className="min-w-0 flex-1 space-y-1">
//             <h2 className="text-xl font-semibold">{displayName}</h2>

//             {profile?.userId && (
//               <p className="text-sm text-muted-foreground">@{profile.userId}</p>
//             )}

//             <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
//               {profile?.bio ||
//                 "Add a short bio to tell readers about yourself."}
//             </p>
//           </div>

//           <Button variant="outline">
//             <Link to="/profile">
//               <PenLine className="mr-2 size-4" />
//               Edit profile
//             </Link>
//           </Button>
//         </CardContent>
//       </Card>

//       {/* Overview */}
//       <section className="space-y-4">
//         <h2 className="text-lg font-semibold">Overview</h2>

//         <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
//           {stats.map((stat) => {
//             const Icon = stat.icon;

//             return (
//               <Card key={stat.label}>
//                 <CardContent className="flex items-center gap-4 p-5">
//                   <div className="rounded-lg bg-muted p-3">
//                     <Icon className="size-5 text-muted-foreground" />
//                   </div>

//                   <div className="min-w-0 space-y-1">
//                     <p className="text-2xl font-bold tabular-nums">
//                       {isLoading || isError ? "—" : stat.value}
//                     </p>
//                     <p className="text-sm text-muted-foreground">
//                       {stat.label}
//                     </p>
//                   </div>
//                 </CardContent>
//               </Card>
//             );
//           })}
//         </div>
//       </section>

//       {/* All articles */}
//       <section className="space-y-5">
//         <div>
//           <h2 className="text-xl font-semibold tracking-tight">
//             Your articles
//           </h2>
//           <p className="text-sm text-muted-foreground mt-1">
//             Manage and organize all your stories in one place.
//           </p>
//         </div>

//         {/* Filters */}
//         <div className="flex items-center gap-2 border-b overflow-x-auto">
//           {filters.map((filter) => (
//             <Button
//               key={filter.value}
//               variant="ghost"
//               size="sm"
//               onClick={() => setActiveFilter(filter.value)}
//               className={`shrink-0 rounded-none border-b-2 ${
//                 activeFilter === filter.value
//                   ? "border-primary text-foreground"
//                   : "border-transparent text-muted-foreground"
//               }`}
//             >
//               {filter.label}
//               <span className="ml-1.5 text-xs text-muted-foreground">
//                 {filter.count}
//               </span>
//             </Button>
//           ))}
//         </div>

//         {/* Loading */}
//         {isLoading && (
//           <p className="py-12 text-center text-muted-foreground">
//             Loading your articles...
//           </p>
//         )}

//         {/* Error */}
//         {isError && (
//           <p className="py-12 text-center text-destructive">
//             {error?.message || "Unable to load your articles."}
//           </p>
//         )}

//         {/* Articles grid */}
//         {!isLoading && !isError && (
//           <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//             {/* Create article card - always first */}
//             <Link to="/dashboard/create" className="group block">
//               <Card className="flex h-full min-h-64 items-center justify-center border-dashed transition-colors group-hover:border-primary group-hover:bg-muted/30">
//                 <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
//                   <div className="rounded-full bg-muted p-4 transition-colors group-hover:bg-primary/10">
//                     <Plus className="size-7 text-muted-foreground group-hover:text-primary" />
//                   </div>

//                   <div className="space-y-1">
//                     <h3 className="font-semibold">Create a new story</h3>
//                     <p className="max-w-48 text-sm text-muted-foreground">
//                       Have something on your mind? Start writing.
//                     </p>
//                   </div>
//                 </CardContent>
//               </Card>
//             </Link>

//             {/* Empty filtered state */}
//             {filteredPosts.length === 0 && (
//               <div className="col-span-full flex flex-col items-center justify-center gap-2 py-12 text-center">
//                 <FileText className="size-8 text-muted-foreground" />

//                 <h3 className="font-semibold">
//                   {posts.length === 0
//                     ? "Your stories will appear here"
//                     : `No ${activeFilter} articles`}
//                 </h3>

//                 <p className="text-sm text-muted-foreground">
//                   {posts.length === 0
//                     ? "Create your first article and start building your collection."
//                     : "Try switching to another filter."}
//                 </p>
//               </div>
//             )}

//             {/* Post cards */}
//             {filteredPosts.map((post) => (
//               <PostCard key={post.$id} {...post} />
//             ))}
//           </div>
//         )}
//       </section>
//     </div>
//   );
// }

// export default Dashboard;

import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  FileText,
  FilePenLine,
  Globe,
  Plus,
  Eye,
  ArrowUpRight,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";

import { Card, CardContent } from "@/components/ui/card";
import { postService } from "@/appwrite/post";
import { useQuery } from "@tanstack/react-query";
import PostCard from "@/components/Post/PostCard";

function Dashboard() {
  const [activeFilter, setActiveFilter] = useState("all");

  const authStatus = useSelector((state) => state.auth.status);
  const user = useSelector((state) => state.auth.userData);
  const profile = useSelector((state) => state.auth.profileData);

  const displayName = profile?.name || user?.name || "Writer";
  const firstName = displayName.trim().split(/\s+/)[0];

  const initials = displayName
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const {
  data: posts = [],
  isLoading,
  isError,
  error,
} = useQuery({
  queryKey: ["posts", user?.$id],
  queryFn: async () => {
    const response = await postService.getAllPostsByAuthor(user.$id);
    return response.rows;
  },
  enabled: authStatus === "authenticated" && !!user?.$id,
});

const publishedPosts = posts.filter(
  (post) => post.status === "public"
);

const draftPosts = posts.filter(
  (post) => post.status === "private"
);

  const totalViews = publishedPosts.reduce(
    (total, post) => total + (Number(post.views) || 0),
    0,
  );

  const stats = [
    {
      label: "Total articles",
      value: posts.length,
      icon: FileText,
    },
    {
      label: "Published",
      value: publishedPosts.length,
      icon: Globe,
    },
    {
      label: "Drafts",
      value: draftPosts.length,
      icon: FilePenLine,
    },
    {
      label: "Total views",
      value: totalViews,
      icon: Eye,
    },
  ];

  // Article filters
  const filters = [
    { label: "All", value: "all", count: posts.length },
    {
      label: "Published",
      value: "published",
      count: publishedPosts.length,
    },
    {
      label: "Drafts",
      value: "drafts",
      count: draftPosts.length,
    },
  ];

  const filteredPosts =
    activeFilter === "published"
      ? publishedPosts
      : activeFilter === "drafts"
        ? draftPosts
        : posts;

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-9 p-5 sm:p-7 lg:p-10">
      {/* Welcome */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-[0.16em] text-muted-foreground">
            YOUR WORKSPACE
          </p>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Welcome back, {firstName}!
          </h1>

          <p className="text-sm text-muted-foreground sm:text-base">
            Here's what's happening with your writing.
          </p>
        </div>

        <Link
          to="/dashboard/create"
          className={buttonVariants({
            variant: "default",
            size: "lg",
          })}
        >
          <Plus />
          Create post
        </Link>
      </section>

      {/* Author profile */}
      <Card className="overflow-hidden border-border/70">
        <CardContent className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-7">
          <Avatar className="size-20 shrink-0 border border-border sm:size-24">
            <AvatarImage src={profile?.avatar || undefined} alt={displayName} />
            <AvatarFallback className="text-2xl">
              {initials || "U"}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1 space-y-1.5">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
              {displayName}
            </h2>

            {profile?.userId && (
              <p className="text-sm text-muted-foreground">@{profile.userId}</p>
            )}

            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {profile?.bio ||
                "Add a short bio to tell readers about yourself."}
            </p>
          </div>

          <Link
            to="/dashboard/edit-profile"
            className={buttonVariants({
              variant: "default",
              size: "lg",
            })}
          >
            <Plus />
            Edit Profile
          </Link>
        </CardContent>
      </Card>

      {/* Overview */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Overview</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            A snapshot of your publishing activity.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <Card
                key={stat.label}
                className="border-border/70 transition-colors hover:border-border"
              >
                <CardContent className="flex items-center gap-3 p-4 sm:gap-4 sm:p-5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted sm:size-12">
                    <Icon className="size-5 text-muted-foreground" />
                  </div>

                  <div className="min-w-0 space-y-1">
                    <p className="text-xl font-bold tabular-nums sm:text-2xl">
                      {isLoading || isError ? "—" : stat.value}
                    </p>
                    <p className="truncate text-xs text-muted-foreground sm:text-sm">
                      {stat.label}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Your articles */}
      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              Your articles
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage and organize all your stories in one place.
            </p>
          </div>

          <Link
  to="/dashboard/posts"
  className={buttonVariants({
    variant: "ghost",
    size: "sm",
  })}
>
  Manage all
  <ArrowUpRight />
</Link>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-1 overflow-x-auto border-b border-border">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={`relative flex shrink-0 items-center gap-2 px-3 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {filter.label}

                <span
                  className={`rounded-md px-1.5 py-0.5 text-xs ${
                    isActive
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {filter.count}
                </span>

                {isActive && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </div>

        {/* Article grid */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {/* Create article card - always visible */}
          <Link to="/dashboard/create" className="group block">
            <Card className="flex h-full min-h-70 items-center justify-center border-dashed border-border transition-all duration-200 group-hover:border-primary/60 group-hover:bg-muted/30">
              <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-muted transition-colors group-hover:bg-primary/10">
                  <Plus className="size-7 text-muted-foreground transition-colors group-hover:text-primary" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-semibold">Create a new story</h3>
                  <p className="max-w-48 text-sm leading-relaxed text-muted-foreground">
                    Have something on your mind? Start writing your next
                    article.
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* Loading */}
          {isLoading &&
            Array.from({ length: 3 }).map((_, index) => (
              <Card
                key={index}
                className="min-h-70 animate-pulse border-border/70"
              >
                <CardContent className="space-y-4 p-4">
                  <div className="h-36 rounded-lg bg-muted" />
                  <div className="h-4 w-3/4 rounded bg-muted" />
                  <div className="h-3 w-1/2 rounded bg-muted" />
                </CardContent>
              </Card>
            ))}

          {/* Error */}
          {isError && (
            <div className="col-span-full rounded-xl border border-destructive/30 p-8 text-center">
              <p className="text-sm text-destructive">
                {error?.message || "Unable to load your articles."}
              </p>
            </div>
          )}

          {/* Empty state */}
          {!isLoading && !isError && filteredPosts.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center gap-3 py-12 text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                <FileText className="size-6 text-muted-foreground" />
              </div>

              <div className="space-y-1">
                <h3 className="font-semibold">
                  {posts.length === 0
                    ? "Your stories will appear here"
                    : `No ${activeFilter} articles`}
                </h3>

                <p className="max-w-sm text-sm text-muted-foreground">
                  {posts.length === 0
                    ? "Create your first article and start building your collection."
                    : "Try another filter to find your articles."}
                </p>
              </div>
            </div>
          )}

          {/* Post cards */}
          {!isLoading &&
            !isError &&
            filteredPosts.map((post) => <PostCard key={post.$id} {...post} />)}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
