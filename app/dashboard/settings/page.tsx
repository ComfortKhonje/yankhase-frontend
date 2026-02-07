'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Store, MapPin, Clock } from 'lucide-react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';

export default function SettingsPage() {
  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', pb: 8 }}>
      
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>Reference Information</Typography>
        <Typography variant="body1" color="text.secondary">
          This verified information is used by Yankhase to answer customer questions accurately.
        </Typography>
      </Box>

      <Stack spacing={4}>
        {/* Business Profile */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-3">
            <Box sx={{ bgcolor: 'info.light', p: 1, borderRadius: 2, display: 'flex' }}>
              <Store size={20} className="text-blue-700" />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={700}>Business Profile</Typography>
              <Typography variant="body2" color="text.secondary">Basic details about your service.</Typography>
            </Box>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Business Name</label>
              <Input 
                defaultValue="Dr. John Doe Dentistry" 
                placeholder="e.g. Acme Clinic" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">What we do (Short Description)</label>
              <Input 
                defaultValue="Specialist family dentistry focusing on implants and cosmetic procedures." 
                placeholder="Briefly describe your services..."
              />
            </div>
          </CardContent>
        </Card>

        {/* Location & Contact */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-3">
            <Box sx={{ bgcolor: 'success.light', p: 1, borderRadius: 2, display: 'flex' }}>
               <MapPin size={20} className="text-green-800" />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={700}>Location & Contact</Typography>
              <Typography variant="body2" color="text.secondary">Where customers can find you.</Typography>
            </Box>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Address</label>
              <Input 
                defaultValue="123 Main Road, Sandton, Johannesburg" 
                placeholder="Full physical address" 
              />
            </div>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Phone Number</label>
                  <Input 
                    defaultValue="+27 11 123 4567" 
                    placeholder="Primary business number" 
                  />
                </div>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <Input 
                    defaultValue="admin@doedentistry.co.za" 
                    placeholder="For official correspondence" 
                  />
                </div>
              </Grid>
            </Grid>
            <div className="space-y-2">
              <label className="text-sm font-medium">Google Maps Link (Optional)</label>
              <Input 
                defaultValue="https://maps.google.com/?q=..."
                placeholder="https://..."
              />
            </div>
          </CardContent>
        </Card>

        {/* Operating Hours */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-3">
            <Box sx={{ bgcolor: 'warning.light', p: 1, borderRadius: 2, display: 'flex' }}>
               <Clock size={20} className="text-orange-800" />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={700}>Operating Hours</Typography>
              <Typography variant="body2" color="text.secondary">When you are available to see customers.</Typography>
            </Box>
          </CardHeader>
          <CardContent>
            <Grid container spacing={2}>
               <Grid size={{ xs: 12, md: 6 }}>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Mon - Fri</label>
                    <Input defaultValue="08:00 - 17:00" />
                  </div>
               </Grid>
               <Grid size={{ xs: 12, md: 6 }}>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Saturday</label>
                    <Input defaultValue="09:00 - 13:00" />
                  </div>
               </Grid>
               <Grid size={{ xs: 12, md: 6 }}>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Sunday</label>
                    <Input defaultValue="Closed" />
                  </div>
               </Grid>
               <Grid size={{ xs: 12, md: 6 }}>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Public Holidays</label>
                    <Input defaultValue="Closed" />
                  </div>
               </Grid>
            </Grid>
          </CardContent>
          <CardFooter className="justify-end bg-gray-50">
             <Button>Save Changes</Button>
          </CardFooter>
        </Card>
      </Stack>

    </Box>
  );
}
