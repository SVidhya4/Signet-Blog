import { Link } from "react-router-dom";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { FileText } from "lucide-react";
function Articles({post}) {
  return (
    <SidebarMenuItem >
      <SidebarMenuButton
        render={<Link to={`/dashboard/posts/${post.$id}/${post.slug}/edit`} />}
        tooltip={post.title}
      >
        <FileText />
        <span>{post.title}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}


export default Articles;