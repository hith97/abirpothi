import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import SignupScreen from './src/pages/SignupScreen';
import SigninScreen from './src/pages/SigninScreen';
import HomeFeedScreen from './src/pages/HomeFeedScreen';
import PostDetailScreen from './src/pages/PostDetailScreen';
import { POSTS } from './src/data/mockFeed';

const ONBOARDING_SLIDES = [
  {
    id: 'onboarding-1',
    title: 'Stay Updated, Stay Engaged',
    subtitle:
      'Stay ahead with live news alerts and a cleaner daily digest built around the stories you care about most.',
    image:
      'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80',
    cta: 'Next',
  },
  {
    id: 'onboarding-2',
    title: 'Explore Your Passions',
    subtitle:
      'Personalize your newsfeed to match your interests with politics, culture, sports, business, and technology.',
    image:
      'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=80',
    cta: 'Next',
  },
  {
    id: 'onboarding-3',
    title: 'Broaden Your View',
    subtitle:
      'Follow trusted sources, discover fresh perspectives, and move from headlines to deeper context in one place.',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    cta: "Let's Get Started",
  },
];

const COUNTRIES = [
  'Afghanistan',
  'Albania',
  'Algeria',
  'Andorra',
  'Angola',
  'Antigua and Barbuda',
  'Argentina',
  'Armenia',
  'Australia',
  'Austria',
  'Bangladesh',
  'Bhutan',
  'Brazil',
  'Canada',
  'India',
  'Nepal',
  'United Kingdom',
  'United States',
];

const TOPICS = [
  {
    id: 'politics',
    title: 'Politics',
    image:
      'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'education',
    title: 'Education',
    image:
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'economy',
    title: 'Economy',
    image:
      'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'technology',
    title: 'Technology',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'food',
    title: 'Food',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'health',
    title: 'Health',
    image:
      'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'sports',
    title: 'Sports',
    image:
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'entertainment',
    title: 'Entertainment',
    image:
      'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80',
  },
];

function AnimatedSplash({ onFinish }) {
  const scale = useRef(new Animated.Value(0.68)).current;
  const opacity = useRef(new Animated.Value(0.1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scale, {
        toValue: 1,
        duration: 900,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      onFinish?.();
    }, 1800);

    return () => clearTimeout(timer);
  }, [onFinish, opacity, scale]);

  return (
    <SafeAreaView style={styles.splashSafeArea} edges={['top']}>
      <View style={styles.splashContent}>
        <Animated.View
          style={[
            styles.splashLogoWrap,
            {
              opacity,
              transform: [{ scale }],
            },
          ]}
        >
          <Image
            source={require('./assets/abirpothi_logo.png')}
            style={styles.splashLogo}
            resizeMode="contain"
          />
        </Animated.View>
        <Animated.Text style={[styles.splashBrandText, { opacity }]}>AbirPothi</Animated.Text>
      </View>
    </SafeAreaView>
  );
}

function OnboardingScreen({ index, onNext, onSkip }) {
  const slide = ONBOARDING_SLIDES[index];
  const isLast = index === ONBOARDING_SLIDES.length - 1;

  return (
    <SafeAreaView style={styles.onboardingSafeArea} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.onboardingContent} showsVerticalScrollIndicator={false}>
        <View style={styles.onboardingHeroCard}>
          <Image source={{ uri: slide.image }} style={styles.onboardingHeroImage} />
          <View style={styles.onboardingLogoBadge}>
            <Image
              source={require('./assets/abirpothi_logo.png')}
              style={styles.onboardingBadgeLogo}
              resizeMode="contain"
            />
          </View>
        </View>

        <Text style={styles.onboardingBrand}>AbirPothi</Text>
        <Text style={styles.onboardingSubBrand}>News Experience</Text>

        <View style={styles.onboardingTextSection}>
          <Text style={styles.onboardingTitle}>{slide.title}</Text>
          <Text style={styles.onboardingSubtitle}>{slide.subtitle}</Text>
        </View>

        <View style={styles.onboardingFooter}>
          {!isLast ? (
            <TouchableOpacity onPress={onSkip}>
              <Text style={styles.onboardingSkipText}>Skip</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.onboardingSkipSpacer} />
          )}

          <View style={styles.onboardingDots}>
            {ONBOARDING_SLIDES.map((item, dotIndex) => (
              <View
                key={item.id}
                style={[
                  styles.onboardingDot,
                  dotIndex === index && styles.onboardingDotActive,
                ]}
              />
            ))}
          </View>

          <View style={styles.onboardingSkipSpacer} />
        </View>

        <TouchableOpacity style={styles.onboardingPrimaryButton} onPress={onNext}>
          <Text style={styles.onboardingPrimaryButtonText}>{slide.cta}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function PersonalizeCountryScreen({ selectedCountry, onContinue, onSkip }) {
  const [query, setQuery] = useState('');

  const visibleCountries = useMemo(() => {
    if (!query.trim()) {
      return COUNTRIES;
    }

    return COUNTRIES.filter((country) =>
      country.toLowerCase().includes(query.trim().toLowerCase())
    );
  }, [query]);

  return (
    <SafeAreaView style={styles.personalizeSafeArea} edges={['top', 'bottom']}>
      <View style={styles.personalizeContainer}>
        <ProgressHeader progressWidth="48%" onSkip={onSkip} />

        <Text style={styles.personalizeQuestion}>Which country do you lived in?</Text>

        <View style={styles.personalizeSearchBox}>
          <Ionicons name="search-outline" size={18} color="#c1c4cc" />
          <TextInput
            value={query}
            onChangeText={setQuery}
            style={styles.personalizeSearchInput}
            placeholder="Search your country..."
            placeholderTextColor="#c1c4cc"
          />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.personalizeListContent}>
          {visibleCountries.map((country) => {
            const isActive = selectedCountry === country;
            return (
              <TouchableOpacity
                key={country}
                style={[styles.countryCard, isActive && styles.countryCardActive]}
                onPress={() => onContinue(country)}
              >
                <Text style={[styles.countryText, isActive && styles.countryTextActive]}>
                  {country}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

function PersonalizeTopicsScreen({ selectedTopics, onToggleTopic, onContinue, onSkip }) {
  return (
    <SafeAreaView style={styles.personalizeSafeArea} edges={['top', 'bottom']}>
      <View style={styles.personalizeContainer}>
        <ProgressHeader progressWidth="100%" onSkip={onSkip} />

        <Text style={styles.personalizeQuestion}>Which topic do you prefer?</Text>
        <Text style={styles.personalizeHelper}>(pick at least 3 topics)</Text>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.topicGrid}>
          {TOPICS.map((topic) => {
            const isSelected = selectedTopics.includes(topic.id);

            return (
              <TouchableOpacity
                key={topic.id}
                activeOpacity={0.9}
                style={[styles.topicCard, isSelected && styles.topicCardSelected]}
                onPress={() => onToggleTopic(topic.id)}
              >
                <ImageBackground
                  source={{ uri: topic.image }}
                  style={styles.topicImage}
                  imageStyle={styles.topicImageStyle}
                >
                  <View style={styles.topicOverlay} />
                  <Text style={styles.topicTitle}>{topic.title}</Text>
                  {isSelected ? (
                    <View style={styles.topicCheck}>
                      <Ionicons name="checkmark" size={14} color="#fff" />
                    </View>
                  ) : null}
                </ImageBackground>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <TouchableOpacity
          style={[
            styles.topicContinueButton,
            selectedTopics.length < 3 && styles.topicContinueButtonDisabled,
          ]}
          onPress={onContinue}
          disabled={selectedTopics.length < 3}
        >
          <Text style={styles.topicContinueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function ProgressHeader({ progressWidth, onSkip }) {
  return (
    <View style={styles.progressHeaderWrap}>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: progressWidth }]} />
      </View>
      <View style={styles.progressCard}>
        <View>
          <Text style={styles.progressTitle}>Personalized Your Account</Text>
          <Text style={styles.progressSubtitle}>
            Stay informed with news that resonates with your preferences.
          </Text>
        </View>
        <TouchableOpacity onPress={onSkip}>
          <Text style={styles.progressSkip}>skip</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [selectedPost, setSelectedPost] = useState(POSTS[0]);
  const [onboardingIndex, setOnboardingIndex] = useState(0);
  const [selectedCountry, setSelectedCountry] = useState('Argentina');
  const [selectedTopics, setSelectedTopics] = useState([
    'economy',
    'technology',
    'entertainment',
  ]);

  const openPost = (post) => {
    setSelectedPost(post);
    setCurrentScreen('post-detail');
  };

  const handleOnboardingNext = () => {
    if (onboardingIndex < ONBOARDING_SLIDES.length - 1) {
      setOnboardingIndex((prev) => prev + 1);
      return;
    }

    setCurrentScreen('signin');
  };

  const handleAuthSuccess = () => {
    setCurrentScreen('personalize-country');
  };

  const handleToggleTopic = (topicId) => {
    setSelectedTopics((prev) =>
      prev.includes(topicId)
        ? prev.filter((topic) => topic !== topicId)
        : [...prev, topicId]
    );
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <AnimatedSplash onFinish={() => setCurrentScreen('onboarding')} />;
      case 'onboarding':
        return (
          <OnboardingScreen
            index={onboardingIndex}
            onNext={handleOnboardingNext}
            onSkip={() => setCurrentScreen('signin')}
          />
        );
      case 'home':
        return <HomeFeedScreen onOpenPost={openPost} />;
      case 'post-detail':
        return <PostDetailScreen post={selectedPost} onBack={() => setCurrentScreen('home')} />;
      case 'personalize-country':
        return (
          <PersonalizeCountryScreen
            selectedCountry={selectedCountry}
            onContinue={(country) => {
              setSelectedCountry(country);
              setCurrentScreen('personalize-topics');
            }}
            onSkip={() => setCurrentScreen('home')}
          />
        );
      case 'personalize-topics':
        return (
          <PersonalizeTopicsScreen
            selectedTopics={selectedTopics}
            onToggleTopic={handleToggleTopic}
            onContinue={() => setCurrentScreen('home')}
            onSkip={() => setCurrentScreen('home')}
          />
        );
      case 'signup':
        return (
          <SignupScreen
            onNavigateToSignin={() => setCurrentScreen('signin')}
            onSignup={handleAuthSuccess}
          />
        );
      case 'signin':
        return (
          <SigninScreen
            onNavigateToSignup={() => setCurrentScreen('signup')}
            onLogin={handleAuthSuccess}
          />
        );
      default:
        return (
          <SigninScreen
            onNavigateToSignup={() => setCurrentScreen('signup')}
            onLogin={handleAuthSuccess}
          />
        );
    }
  };

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <StatusBar style="dark" />
        {renderScreen()}
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  splashSafeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  splashContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  splashLogoWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashLogo: {
    width: 210,
    height: 110,
  },
  splashBrandText: {
    marginTop: 4,
    fontSize: 24,
    fontWeight: '800',
    color: '#2c2c2c',
    letterSpacing: 0.4,
  },
  onboardingSafeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  onboardingContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 24,
  },
  onboardingHeroCard: {
    height: 330,
    borderRadius: 34,
    overflow: 'hidden',
    backgroundColor: '#f7f9fc',
    marginBottom: 24,
  },
  onboardingHeroImage: {
    width: '100%',
    height: '100%',
  },
  onboardingLogoBadge: {
    position: 'absolute',
    left: '50%',
    bottom: -30,
    marginLeft: -42,
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6,
  },
  onboardingBadgeLogo: {
    width: 60,
    height: 36,
  },
  onboardingBrand: {
    marginTop: 14,
    textAlign: 'center',
    fontSize: 30,
    fontWeight: '800',
    color: '#1f1f1f',
  },
  onboardingSubBrand: {
    textAlign: 'center',
    fontSize: 15,
    color: '#959aa4',
    marginTop: 4,
  },
  onboardingTextSection: {
    marginTop: 34,
    paddingHorizontal: 8,
  },
  onboardingTitle: {
    textAlign: 'center',
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '800',
    color: '#141414',
    marginBottom: 14,
  },
  onboardingSubtitle: {
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 23,
    color: '#9ba1ab',
  },
  onboardingFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
    marginBottom: 18,
  },
  onboardingSkipText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#aeb3bc',
  },
  onboardingSkipSpacer: {
    width: 40,
  },
  onboardingDots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  onboardingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#e2e5ea',
  },
  onboardingDotActive: {
    width: 28,
    backgroundColor: '#ff4977',
  },
  onboardingPrimaryButton: {
    height: 52,
    borderRadius: 14,
    backgroundColor: '#ff4977',
    alignItems: 'center',
    justifyContent: 'center',
  },
  onboardingPrimaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
  personalizeSafeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  personalizeContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 14,
  },
  progressHeaderWrap: {
    marginBottom: 22,
  },
  progressTrack: {
    height: 4,
    borderRadius: 999,
    backgroundColor: '#f1f1f4',
    overflow: 'hidden',
    marginBottom: 14,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#ff4977',
    borderRadius: 999,
  },
  progressCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#f3f3f6',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1e1e1f',
    marginBottom: 4,
  },
  progressSubtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: '#c0c2c9',
    maxWidth: 220,
  },
  progressSkip: {
    fontSize: 14,
    color: '#c7cad1',
  },
  personalizeQuestion: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '800',
    color: '#1c1c1d',
    marginBottom: 8,
  },
  personalizeHelper: {
    textAlign: 'center',
    marginBottom: 16,
    fontSize: 14,
    color: '#b3b7bf',
  },
  personalizeSearchBox: {
    height: 52,
    borderRadius: 14,
    backgroundColor: '#f7f8fb',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  personalizeSearchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: '#222',
  },
  personalizeListContent: {
    paddingBottom: 110,
  },
  countryCard: {
    minHeight: 58,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#f0f1f4',
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  countryCardActive: {
    borderColor: '#ff7c98',
    backgroundColor: '#fff5f8',
  },
  countryText: {
    fontSize: 15,
    color: '#2d2d2f',
    fontWeight: '600',
  },
  countryTextActive: {
    color: '#d84a72',
  },
  topicGrid: {
    paddingBottom: 18,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  topicCard: {
    width: '48.5%',
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
  },
  topicCardSelected: {
    borderWidth: 2,
    borderColor: '#ff4977',
  },
  topicImage: {
    height: 110,
    justifyContent: 'flex-end',
    padding: 12,
  },
  topicImageStyle: {
    borderRadius: 14,
  },
  topicOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.26)',
    borderRadius: 14,
  },
  topicTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  topicCheck: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#ff4977',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topicContinueButton: {
    height: 52,
    borderRadius: 14,
    backgroundColor: '#ff4977',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topicContinueButtonDisabled: {
    backgroundColor: '#f4a7bb',
  },
  topicContinueButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
});
