'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { LogOut, Download, Mail, Building, Phone, MessageSquare, Calendar, AlertCircle } from 'lucide-react';

interface Inquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
  createdAt: string;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [adminEmail, setAdminEmail] = useState('');

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('adminToken');
    const email = localStorage.getItem('adminEmail');

    if (!token) {
      router.push('/admin/login');
      return;
    }

    if (email) {
      setAdminEmail(email);
    }

    // Fetch inquiries
    fetchInquiries(token);
  }, [router]);

  const fetchInquiries = async (token: string) => {
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:6001';
      const response = await fetch(`${backendUrl}/api/v1/inquiries`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setInquiries(data.data || []);
      } else {
        setError('Failed to fetch inquiries');
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Unable to connect to server');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminEmail');
    router.push('/admin/login');
  };

  const handleDownloadCSV = () => {
    if (inquiries.length === 0) {
      return;
    }

    // Create CSV content
    const headers = ['ID', 'Name', 'Email', 'Company', 'Phone', 'Message', 'Created At'];
    const csvRows = [
      headers.join(','),
      ...inquiries.map(inquiry => [
        inquiry.id,
        `"${inquiry.name}"`,
        inquiry.email,
        `"${inquiry.company || 'N/A'}"`,
        `"${inquiry.phone || 'N/A'}"`,
        `"${inquiry.message.replace(/"/g, '""')}"`, // Escape quotes
        new Date(inquiry.createdAt).toLocaleString(),
      ].join(',')),
    ];

    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `inquiries-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadJSON = () => {
    if (inquiries.length === 0) {
      return;
    }

    const jsonContent = JSON.stringify(inquiries, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `inquiries-${new Date().toISOString().split('T')[0]}.json`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#1a1f36] to-[#0f1729] flex items-center justify-center">
        <p className="text-gray-300">Loading inquiries...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1f36] to-[#0f1729]">
      {/* Header */}
      <div className="border-b border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-sm text-gray-400">{adminEmail}</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="border-white/20 text-white hover:bg-white/10"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Card */}
        <Card className="mb-6 bg-white/5 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white">Consultation Inquiries</CardTitle>
            <CardDescription className="text-gray-400">
              Total inquiries: {inquiries.length}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Button
                onClick={handleDownloadCSV}
                disabled={inquiries.length === 0}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Download className="mr-2 h-4 w-4" />
                Download CSV
              </Button>
              <Button
                onClick={handleDownloadJSON}
                disabled={inquiries.length === 0}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
              >
                <Download className="mr-2 h-4 w-4" />
                Download JSON
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive" className="mb-6 bg-red-500/10 border-red-500/50">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Inquiries Table */}
        {inquiries.length === 0 ? (
          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardContent className="py-12 text-center">
              <p className="text-gray-400">No inquiries yet</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {inquiries.map((inquiry) => (
              <Card key={inquiry.id} className="bg-white/5 border-white/10 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-white">{inquiry.name}</CardTitle>
                      <CardDescription className="text-gray-400 flex items-center gap-2 mt-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(inquiry.createdAt).toLocaleString()}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-gray-300">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <a href={`mailto:${inquiry.email}`} className="hover:text-white">
                      {inquiry.email}
                    </a>
                  </div>

                  {inquiry.company && (
                    <div className="flex items-center gap-2 text-gray-300">
                      <Building className="h-4 w-4 text-gray-400" />
                      {inquiry.company}
                    </div>
                  )}

                  {inquiry.phone && (
                    <div className="flex items-center gap-2 text-gray-300">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <a href={`tel:${inquiry.phone}`} className="hover:text-white">
                        {inquiry.phone}
                      </a>
                    </div>
                  )}

                  <div className="flex gap-2 text-gray-300 pt-2">
                    <MessageSquare className="h-4 w-4 text-gray-400 mt-1 flex-shrink-0" />
                    <p className="text-sm whitespace-pre-wrap">{inquiry.message}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
