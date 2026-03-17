'use client';

import { useState } from 'react';
import { 
  Container, TextField, Button, Box, Typography, 
  Paper, Card, CardMedia, CardContent, Chip,
  CircularProgress, Alert, Grid
} from '@mui/material';
import { CloudUpload, PlayArrow, Download } from '@mui/icons-material';
import { gql, useQuery, useMutation } from '@apollo/client';

// GraphQL Queries and Mutations
const GET_LISTINGS = gql`
  query GetListings($userId: String) {
    listings(userId: $userId) {
      id
      address
      city
      state
      zipCode
      price
      bedrooms
      bathrooms
      sqft
      images
      description
      status
      videoUrl
      thumbnailUrl
      aspectRatio
      createdAt
    }
  }
`;

const CREATE_LISTING = gql`
  mutation CreateListing($input: CreateListingInput!) {
    createListing(input: $input) {
      id
      address
      status
    }
  }
`;

const GENERATE_VIDEO = gql`
  mutation GenerateVideo($id: ID!) {
    generateListingVideo(id: $id) {
      id
      status
      videoUrl
      thumbnailUrl
      aspectRatio
    }
  }
`;

const DELETE_LISTING = gql`
  mutation DeleteListing($id: ID!) {
    deleteListing(id: $id)
  }
`;

export default function Home() {
  const [formData, setFormData] = useState({
    address: '',
    city: '',
    state: '',
    zipCode: '',
    price: '',
    bedrooms: '',
    bathrooms: '',
    sqft: '',
    description: '',
    images: '',
  });

  const { data, loading, refetch } = useQuery(GET_LISTINGS, {
    variables: { userId: 'default-user' },
  });

  const [createListing, { loading: creating }] = useMutation(CREATE_LISTING);
  const [generateVideo, { loading: generating }] = useMutation(GENERATE_VIDEO);
  const [deleteListing] = useMutation(DELETE_LISTING);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const images = formData.images.split(',').map(img => img.trim()).filter(Boolean);
    
    await createListing({
      variables: {
        input: {
          ...formData,
          images,
          userId: 'default-user',
        }
      }
    });
    
    setFormData({
      address: '', city: '', state: '', zipCode: '',
      price: '', bedrooms: '', bathrooms: '', sqft: '',
      description: '', images: '',
    });
    refetch();
  };

  const handleGenerateVideo = async (id: string) => {
    await generateVideo({ variables: { id } });
    refetch();
  };

  const handleDelete = async (id: string) => {
    await deleteListing({ variables: { id } });
    refetch();
  };

  const listings: Array<{id: string; address: string; city?: string; state?: string; zipCode?: string; price?: string; bedrooms?: string; bathrooms?: string; sqft?: string; images?: string[]; status: string; videoUrl?: string; thumbnailUrl?: string; aspectRatio?: string; createdAt?: string}> = data?.listings || [];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5', pb: 4 }}>
      {/* Header */}
      <Box sx={{ bgcolor: '#1a1a2e', color: 'white', py: 3, mb: 4 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" fontWeight="bold">
            ListingReel 🎬
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            AI Property Video Generator for TikTok, Reels & Shorts
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Listing Input Form */}
          <Grid item xs={12} md={5}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                📝 New Property Listing
              </Typography>
              <form onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Property Address"
                      value={formData.address}
                      onChange={e => setFormData({...formData, address: e.target.value})}
                      required
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="City"
                      value={formData.city}
                      onChange={e => setFormData({...formData, city: e.target.value})}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={3}>
                    <TextField
                      fullWidth
                      label="State"
                      value={formData.state}
                      onChange={e => setFormData({...formData, state: e.target.value})}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={3}>
                    <TextField
                      fullWidth
                      label="ZIP"
                      value={formData.zipCode}
                      onChange={e => setFormData({...formData, zipCode: e.target.value})}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Price"
                      value={formData.price}
                      onChange={e => setFormData({...formData, price: e.target.value})}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={4}>
                    <TextField
                      fullWidth
                      label="Beds"
                      value={formData.bedrooms}
                      onChange={e => setFormData({...formData, bedrooms: e.target.value})}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={2}>
                    <TextField
                      fullWidth
                      label="Baths"
                      value={formData.bathrooms}
                      onChange={e => setFormData({...formData, bathrooms: e.target.value})}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Square Feet"
                      value={formData.sqft}
                      onChange={e => setFormData({...formData, sqft: e.target.value})}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Image URLs (comma separated)"
                      value={formData.images}
                      onChange={e => setFormData({...formData, images: e.target.value})}
                      size="small"
                      placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Description"
                      value={formData.description}
                      onChange={e => setFormData({...formData, description: e.target.value})}
                      multiline
                      rows={3}
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button 
                      type="submit" 
                      variant="contained" 
                      fullWidth
                      disabled={creating}
                      startIcon={<CloudUpload />}
                      sx={{ bgcolor: '#e94560', '&:hover': { bgcolor: '#d63850' } }}
                    >
                      {creating ? 'Creating...' : 'Create Listing'}
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Paper>

            {/* Usage Stats */}
            <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
              <Typography variant="h6" gutterBottom>
                📊 Usage This Month
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#f0f0f0', borderRadius: 2 }}>
                    <Typography variant="h4" color="primary">{listings.length}</Typography>
                    <Typography variant="body2" color="text.secondary">Listings Created</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#f0f0f0', borderRadius: 2 }}>
                    <Typography variant="h4" color="secondary">{listings.filter((l) => l.status === 'completed').length}</Typography>
                    <Typography variant="body2" color="text.secondary">Videos Generated</Typography>
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </Grid>

          {/* Listings Dashboard */}
          <Grid item xs={12} md={7}>
            <Typography variant="h6" gutterBottom>
              🎯 Your Listings
            </Typography>
            {loading ? (
              <CircularProgress />
            ) : listings.length === 0 ? (
              <Alert severity="info">No listings yet. Create your first one!</Alert>
            ) : (
              <Grid container spacing={2}>
                {listings.map((listing) => (
                  <Grid item xs={12} key={listing.id}>
                    <Card elevation={2}>
                      <Grid container>
                        <Grid item xs={4}>
                          <CardMedia
                            component="img"
                            height="140"
                            image={listing.thumbnailUrl || listing.images?.[0] || 'https://via.placeholder.com/640x360'}
                            alt={listing.address}
                            sx={{ objectFit: 'cover' }}
                          />
                        </Grid>
                        <Grid item xs={8}>
                          <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                              <Box>
                                <Typography variant="h6">{listing.address}</Typography>
                                <Typography variant="body2" color="text.secondary">
                                  {listing.city}, {listing.state} {listing.zipCode}
                                </Typography>
                              </Box>
                              <Chip 
                                label={listing.status} 
                                color={listing.status === 'completed' ? 'success' : listing.status === 'processing' ? 'warning' : 'default'}
                                size="small"
                              />
                            </Box>
                            <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
                              {listing.price}
                            </Typography>
                            <Typography variant="body2" sx={{ mt: 1 }}>
                              {listing.bedrooms} bed • {listing.bathrooms} bath • {listing.sqft} sqft
                            </Typography>
                            
                            <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                              {listing.status === 'pending' && (
                                <Button 
                                  size="small" 
                                  variant="contained"
                                  disabled={generating}
                                  onClick={() => handleGenerateVideo(listing.id)}
                                  startIcon={<PlayArrow />}
                                  sx={{ bgcolor: '#e94560', '&:hover': { bgcolor: '#d63850' } }}
                                >
                                  {generating ? 'Generating...' : 'Generate Video'}
                                </Button>
                              )}
                              
                              {listing.status === 'processing' && (
                                <Button size="small" disabled>
                                  <CircularProgress size={16} sx={{ mr: 1 }} />
                                  Processing...
                                </Button>
                              )}
                              
                              {listing.status === 'completed' && (
                                <>
                                  <Button 
                                    size="small" 
                                    variant="outlined"
                                    startIcon={<PlayArrow />}
                                    onClick={() => window.open(listing.videoUrl, '_blank')}
                                  >
                                    Preview
                                  </Button>
                                  <Button 
                                    size="small" 
                                    variant="outlined"
                                    startIcon={<Download />}
                                    onClick={() => {
                                      if (!listing.videoUrl) return;
                                      const link = document.createElement('a');
                                      link.href = listing.videoUrl;
                                      link.download = `listing-${listing.id}.mp4`;
                                      link.click();
                                    }}
                                  >
                                    Download
                                  </Button>
                                  {listing.aspectRatio && (
                                    <Chip label={`${listing.aspectRatio}`} size="small" variant="outlined" />
                                  )}
                                </>
                              )}
                              
                              <Button 
                                size="small" 
                                color="error"
                                onClick={() => handleDelete(listing.id)}
                              >
                                Delete
                              </Button>
                            </Box>
                          </CardContent>
                        </Grid>
                      </Grid>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
