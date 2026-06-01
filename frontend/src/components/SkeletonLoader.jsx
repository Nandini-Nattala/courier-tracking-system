import { Skeleton, Box, Grid, Card, CardContent } from '@mui/material';

// Dashboard KPI metric cards loader
export const CardSkeleton = () => (
  <Grid container spacing={3}>
    {[1, 2, 3, 4, 5].map((item) => (
      <Grid item xs={12} sm={6} md={2.4} key={item}>
        <Card sx={{ p: 2, height: '100%' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Skeleton variant="circular" width={40} height={40} />
            <Skeleton variant="text" width="40%" height={20} />
          </Box>
          <Skeleton variant="text" width="60%" height={30} />
          <Skeleton variant="text" width="80%" height={15} />
        </Card>
      </Grid>
    ))}
  </Grid>
);

// Table loader
export const TableSkeleton = ({ rows = 5 }) => (
  <Box sx={{ width: '100%', mt: 2 }}>
    <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
      <Skeleton variant="rectangular" width="40%" height={40} sx={{ borderRadius: 2 }} />
      <Skeleton variant="rectangular" width="15%" height={40} sx={{ borderRadius: 2 }} />
      <Box sx={{ flexGrow: 1 }} />
      <Skeleton variant="rectangular" width="10%" height={40} sx={{ borderRadius: 2 }} />
    </Box>
    <Skeleton variant="rectangular" width="100%" height={45} sx={{ mb: 1, borderRadius: 1 }} />
    {Array.from({ length: rows }).map((_, idx) => (
      <Skeleton key={idx} variant="rectangular" width="100%" height={56} sx={{ mb: 1, borderRadius: 1 }} />
    ))}
  </Box>
);

// Graph loader
export const ChartSkeleton = () => (
  <Card sx={{ height: '100%' }}>
    <CardContent>
      <Skeleton variant="text" width="40%" height={25} sx={{ mb: 1 }} />
      <Skeleton variant="text" width="20%" height={15} sx={{ mb: 3 }} />
      <Skeleton variant="rectangular" width="100%" height={250} sx={{ borderRadius: 2 }} />
    </CardContent>
  </Card>
);

const SkeletonLoader = {
  CardSkeleton,
  TableSkeleton,
  ChartSkeleton,
};

export default SkeletonLoader;
