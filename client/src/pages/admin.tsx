import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { type User } from "@shared/schema";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function Admin() {
  const { data: users, isLoading } = useQuery<User[]>({
    queryKey: ["/api/users"],
  });

  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card data-testid="admin-card">
            <CardHeader>
              <CardTitle className="text-2xl font-light text-gray-800">Registered Users</CardTitle>
              <CardDescription className="text-sm text-gray-500 font-light">
                View all users who have registered
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-12" data-testid="loading-state">
                  <p className="text-gray-500 font-light">Loading users...</p>
                </div>
              ) : users && users.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table data-testid="users-table">
                    <TableHeader>
                      <TableRow>
                        <TableHead className="font-light text-gray-600">Username</TableHead>
                        <TableHead className="font-light text-gray-600">Email</TableHead>
                        <TableHead className="font-light text-gray-600">Registration Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((user) => (
                        <TableRow key={user.id} data-testid={`user-row-${user.id}`}>
                          <TableCell className="font-light text-gray-800">
                            {user.username}
                          </TableCell>
                          <TableCell className="font-light text-gray-600">
                            {user.email}
                          </TableCell>
                          <TableCell className="font-light text-gray-600">
                            {formatDate(user.createdAt)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-12" data-testid="empty-state">
                  <p className="text-gray-500 font-light">No users yet</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
