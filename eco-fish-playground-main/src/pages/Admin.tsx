import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AdminTeam from "@/components/admin/AdminTeam";
import AdminPublications from "@/components/admin/AdminPublications";
import AdminProjects from "@/components/admin/AdminProjects";
import AdminAlumni from "@/components/admin/AdminAlumni";
import AdminCollaborators from "@/components/admin/AdminCollaborators";
import { LogOut, Shield } from "lucide-react";

const Admin = () => {
  const { user, isAdmin, loading, signOut } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <Shield className="h-16 w-16 text-muted-foreground" />
        <p className="text-lg text-muted-foreground">You don't have admin access.</p>
        <Button variant="outline" onClick={signOut}>Sign Out</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="container flex items-center justify-between py-3">
          <h1 className="text-xl font-display font-bold text-primary flex items-center gap-2">
            <Shield size={20} /> Admin Panel
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">{user.email}</span>
            <Button variant="outline" size="sm" onClick={signOut}>
              <LogOut size={16} /> Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container py-6">
        <Tabs defaultValue="team">
          <TabsList className="mb-6 flex-wrap h-auto">
            <TabsTrigger value="team">Team</TabsTrigger>
            <TabsTrigger value="publications">Publications</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="alumni">Alumni</TabsTrigger>
            <TabsTrigger value="collaborators">Collaborators</TabsTrigger>
          </TabsList>
          <TabsContent value="team"><AdminTeam /></TabsContent>
          <TabsContent value="publications"><AdminPublications /></TabsContent>
          <TabsContent value="projects"><AdminProjects /></TabsContent>
          <TabsContent value="alumni"><AdminAlumni /></TabsContent>
          <TabsContent value="collaborators"><AdminCollaborators /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;
