import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { type ContactInquiry } from "@shared/schema";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function Admin() {
  const { data: inquiries, isLoading } = useQuery<ContactInquiry[]>({
    queryKey: ["/api/contact"],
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

  const getGradeLevelLabel = (level: string) => {
    const labels: Record<string, string> = {
      elementary: "Elementary",
      middle: "Middle School",
      high: "High School",
      ap: "AP Physics",
      competition: "Competition",
    };
    return labels[level] || level;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main className="pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card data-testid="admin-card">
            <CardHeader>
              <CardTitle className="text-3xl font-bold">Contact Form Submissions</CardTitle>
              <CardDescription>
                View all student inquiries submitted through the contact form
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-12" data-testid="loading-state">
                  <p className="text-muted-foreground">Loading submissions...</p>
                </div>
              ) : inquiries && inquiries.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table data-testid="inquiries-table">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Level</TableHead>
                        <TableHead>Areas of Interest</TableHead>
                        <TableHead>Comments</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {inquiries.map((inquiry) => (
                        <TableRow key={inquiry.id} data-testid={`inquiry-row-${inquiry.id}`}>
                          <TableCell className="whitespace-nowrap">
                            {formatDate(inquiry.createdAt)}
                          </TableCell>
                          <TableCell className="font-medium">
                            {inquiry.firstName} {inquiry.lastName || ""}
                          </TableCell>
                          <TableCell>{inquiry.email}</TableCell>
                          <TableCell>{inquiry.phone || <span className="text-muted-foreground italic">N/A</span>}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">
                              {getGradeLevelLabel(inquiry.gradeLevel)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-1">
                              {inquiry.areasOfInterest && inquiry.areasOfInterest.length > 0 ? (
                                inquiry.areasOfInterest.map((area, idx) => (
                                  <Badge key={idx} variant="outline" className="text-xs">
                                    {area}
                                  </Badge>
                                ))
                              ) : (
                                <span className="text-muted-foreground italic">None specified</span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="max-w-xs">
                            {inquiry.comments || <span className="text-muted-foreground italic">No comments</span>}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-12" data-testid="empty-state">
                  <p className="text-muted-foreground">No submissions yet</p>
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
