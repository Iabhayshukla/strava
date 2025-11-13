import { useState, useEffect } from 'react';
import { Box, Button, Container, Grid, Typography, Card, CardContent, List, ListItem, ListItemIcon, ListItemText, Divider, ToggleButton, ToggleButtonGroup } from '@mui/material';
import { styled } from '@mui/material/styles';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { motion } from 'framer-motion';
const PricingCard = styled(Card)(({ theme, featured }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'all 0.3s ease',
  border: featured ? `2px solid ${theme.palette.primary.main}` : '1px solid #e0e0e0',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: theme.shadows[8],
  },
}));
const Premium = () => {
  const [billingCycle, setBillingCycle] = useState('yearly');
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(true);
  }, []);
  const handleBillingChange = (event, newBilling) => {
    if (newBilling !== null) {
      setBillingCycle(newBilling);
    }
  };
  const features = [
    'Advanced Performance Metrics',
    'Training Plans & Workouts',
    'Live Segments',
    'Route Planning',
    'Training Dashboard',
    'Personalized Coaching',
    'Custom Goals',
    'No Ads',
    'Priority Support'
  ];
  const plans = [
    {
      name: 'Free',
      price: '0',
      period: 'forever',
      description: 'Basic tracking and community features',
      features: [true, false, false, false, false, false, false, false, false],
      buttonText: 'Get Started',
      buttonVariant: 'outlined',
    },
    {
      name: 'Premium',
      price: billingCycle === 'yearly' ? '5' : '7.99',
      period: billingCycle === 'yearly' ? 'per month, billed annually' : 'per month',
      description: 'Everything in Free, plus:',
      features: [true, true, true, true, true, false, false, true, false],
      buttonText: 'Subscribe Now',
      buttonVariant: 'contained',
      featured: true,
      save: billingCycle === 'yearly' ? 'Save 30%' : '',
    },
    {
      name: 'Pro',
      price: billingCycle === 'yearly' ? '9.99' : '14.99',
      period: billingCycle === 'yearly' ? 'per month, billed annually' : 'per month',
      description: 'Everything in Premium, plus:',
      features: [true, true, true, true, true, true, true, true, true],
      buttonText: 'Go Pro',
      buttonVariant: 'contained',
      pro: true,
      save: billingCycle === 'yearly' ? 'Save 33%' : '',
    },
  ];
  return (
    <Box sx={{ overflow: 'hidden' }}>
      {}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
          color: 'white',
          padding: { xs: '100px 0 80px', md: '140px 0 100px' },
          position: 'relative',
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Typography
              variant="h1"
              component="h1"
              sx={{
                fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem' },
                fontWeight: 700,
                mb: 3,
                lineHeight: 1.2,
              }}
            >
              Strava Premium
            </Typography>
            <Typography
              variant="h5"
              sx={{
                mb: 5,
                maxWidth: '700px',
                margin: '0 auto',
                opacity: 0.9,
              }}
            >
              Get more from your training with advanced features designed to help you reach your goals faster.
            </Typography>
          </motion.div>
        </Container>
      </Box>
      {}
      <Box sx={{ py: 5, textAlign: 'center' }}>
        <ToggleButtonGroup
          color="primary"
          value={billingCycle}
          exclusive
          onChange={handleBillingChange}
          aria-label="billing cycle"
          sx={{
            bgcolor: '#f5f5f5',
            p: 0.5,
            borderRadius: '50px',
            display: 'inline-flex',
          }}
        >
          <ToggleButton
            value="monthly"
            sx={{
              borderRadius: '50px',
              px: 4,
              py: 1,
              fontWeight: 600,
              '&.Mui-selected': {
                bgcolor: 'white',
                boxShadow: 1,
                color: 'primary.main',
              },
            }}
          >
            Monthly
          </ToggleButton>
          <ToggleButton
            value="yearly"
            sx={{
              borderRadius: '50px',
              px: 4,
              py: 1,
              fontWeight: 600,
              '&.Mui-selected': {
                bgcolor: 'white',
                boxShadow: 1,
                color: 'primary.main',
              },
            }}
          >
            Yearly (Save 30%)
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
      {}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4} alignItems="stretch">
          {plans.map((plan, index) => (
            <Grid item xs={12} md={4} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <PricingCard featured={plan.featured}>
                  <CardContent sx={{ p: 4, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    {plan.save && (
                      <Box
                        sx={{
                          bgcolor: 'primary.light',
                          color: 'primary.contrastText',
                          display: 'inline-block',
                          px: 2,
                          py: 0.5,
                          borderRadius: 1,
                          mb: 2,
                          alignSelf: 'flex-start',
                          fontSize: '0.8rem',
                          fontWeight: 'bold',
                        }}
                      >
                        {plan.save}
                      </Box>
                    )}
                    <Typography variant="h4" component="h3" gutterBottom sx={{ fontWeight: 700 }}>
                      {plan.name}
                    </Typography>
                    <Box sx={{ mb: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'baseline', mb: 1 }}>
                        <Typography variant="h3" component="div" sx={{ fontWeight: 700, mr: 1 }}>
                          ${plan.price}
                        </Typography>
                        {plan.price !== '0' && (
                          <Typography variant="subtitle1" color="text.secondary">
                            /mo
                          </Typography>
                        )}
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        {plan.period}
                      </Typography>
                    </Box>
                    <Typography variant="body1" sx={{ mb: 3, minHeight: '60px' }}>
                      {plan.description}
                    </Typography>
                    <Divider sx={{ my: 2 }} />
                    <List sx={{ mb: 3, flexGrow: 1 }}>
                      {features.map((feature, i) => (
                        <ListItem key={i} disableGutters sx={{ px: 0, py: 0.5 }}>
                          <ListItemIcon sx={{ minWidth: 36 }}>
                            {plan.features[i] ? (
                              <CheckCircleIcon color="primary" />
                            ) : (
                              <CheckCircleIcon sx={{ color: 'action.disabled' }} />
                            )}
                          </ListItemIcon>
                          <ListItemText
                            primary={feature}
                            primaryTypographyProps={{
                              color: plan.features[i] ? 'text.primary' : 'text.disabled',
                            }}
                          />
                        </ListItem>
                      ))}
                    </List>
                    <Button
                      fullWidth
                      variant={plan.buttonVariant}
                      color={plan.pro ? 'secondary' : 'primary'}
                      size="large"
                      sx={{
                        mt: 'auto',
                        py: 1.5,
                        borderRadius: '8px',
                        fontWeight: 'bold',
                        fontSize: '1.1rem',
                        textTransform: 'none',
                        ...(plan.featured && {
                          backgroundColor: 'primary.main',
                          color: 'white',
                          '&:hover': {
                            backgroundColor: 'primary.dark',
                          },
                        }),
                        ...(plan.pro && {
                          backgroundColor: 'secondary.main',
                          color: 'white',
                          '&:hover': {
                            backgroundColor: 'secondary.dark',
                          },
                        }),
                      }}
                    >
                      {plan.buttonText}
                    </Button>
                  </CardContent>
                </PricingCard>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
      {}
      <Box sx={{ py: 10, bgcolor: '#f9f9f9' }}>
        <Container maxWidth="lg">
          <Typography
            variant="h2"
            component="h2"
            align="center"
            sx={{ mb: 8, fontWeight: 700 }}
          >
            Premium Features
          </Typography>
          <Grid container spacing={6}>
            {[
              {
                icon: '📊',
                title: 'Advanced Analytics',
                description: 'Dive deep into your performance with detailed metrics and insights.',
              },
              {
                icon: '🎯',
                title: 'Personalized Goals',
                description: 'Set and track custom fitness goals tailored to your training.',
              },
              {
                icon: '🗺️',
                title: 'Route Planning',
                description: 'Discover and create routes with our global heatmap data.',
              },
              {
                icon: '🏆',
                title: 'Live Segments',
                description: 'Compete on popular routes and compare with your past efforts.',
              },
              {
                icon: '📱',
                title: 'No Ads',
                description: 'Enjoy an ad-free experience across all your devices.',
              },
              {
                icon: '🛡️',
                title: 'Safety Features',
                description: 'Share your live location with safety contacts during activities.',
              },
            ].map((feature, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Box
                    sx={{
                      bgcolor: 'background.paper',
                      p: 4,
                      borderRadius: 2,
                      height: '100%',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                        boxShadow: 3,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        fontSize: '2.5rem',
                        mb: 2,
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: 'primary.light',
                        color: 'primary.contrastText',
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 600 }}>
                      {feature.title}
                    </Typography>
                    <Typography color="text.secondary">
                      {feature.description}
                    </Typography>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      {}
      <Box sx={{ py: 10, textAlign: 'center' }}>
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 700 }}>
              Ready to Elevate Your Training?
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 4, maxWidth: '700px', margin: '0 auto 2rem' }}>
              Join millions of athletes who are already taking their training to the next level with Strava Premium.
            </Typography>
            <Button
              variant="contained"
              color="primary"
              size="large"
              sx={{
                borderRadius: '30px',
                padding: '12px 32px',
                fontWeight: 'bold',
                fontSize: '1.1rem',
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: '#e64400',
                },
              }}
            >
              Start Your Free Trial
            </Button>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              No credit card required. Cancel anytime.
            </Typography>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};
export default Premium;
