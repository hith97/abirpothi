import React from 'react';
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { FEATURED_STORY, POLL, POSTS } from '../data/mockFeed';

const CATEGORIES = ['Popular', 'All', 'Politics', 'Tech', 'Healthy', 'Science'];

const StatAction = ({ icon, color, label }) => (
  <TouchableOpacity style={styles.statAction}>
    <Ionicons name={icon} size={15} color={color} />
    <Text style={[styles.statActionText, { color }]}>{label}</Text>
  </TouchableOpacity>
);

const PostCard = ({ post, onPress }) => (
  <TouchableOpacity style={styles.postCard} activeOpacity={0.92} onPress={() => onPress(post)}>
    <Image source={{ uri: post.image }} style={styles.postImage} />
    <View style={styles.postContent}>
      <Text style={styles.postTitle}>{post.title}</Text>
      <Text style={styles.postMeta}>
        {post.source}
        <Text style={styles.dot}>  |  </Text>
        {post.time}
      </Text>
      <Text style={styles.postExcerpt} numberOfLines={2}>
        {post.excerpt}
      </Text>
    </View>
    <View style={styles.postFooter}>
      <View style={styles.statGroup}>
        <StatAction icon="heart-outline" color="#f4a653" label={String(post.likes)} />
        <StatAction icon="chatbubble-outline" color="#6aa3ff" label={String(post.comments)} />
        <StatAction icon="share-social-outline" color="#8f8f8f" label="Share" />
      </View>
      <Ionicons name="ellipsis-vertical" size={16} color="#afb3ba" />
    </View>
  </TouchableOpacity>
);

const HomeFeedScreen = ({ onOpenPost }) => {
  const featuredPost = POSTS[0];
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.screen}>
        <View style={styles.topRow}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="menu" size={22} color="#1da2ff" />
          </TouchableOpacity>
          <View style={styles.locationWrap}>
            <Ionicons name="location-sharp" size={14} color="#1b1b1d" />
            <Text style={styles.locationText}>G.T. Road, Kolkata</Text>
            <Ionicons name="chevron-down" size={12} color="#666" />
          </View>
          <View style={styles.topActions}>
            <TouchableOpacity style={styles.coinPill}>
              <Ionicons name="star" size={14} color="#f5b000" />
              <Text style={styles.coinText}>599</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="notifications" size={21} color="#2ea8ff" />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsRow}
          >
            {CATEGORIES.map((item, index) => (
              <View key={item} style={styles.tabItem}>
                <Text style={[styles.tabText, index === 0 && styles.tabTextActive]}>{item}</Text>
                {index === 0 ? <View style={styles.activeUnderline} /> : null}
              </View>
            ))}
          </ScrollView>

          <TouchableOpacity activeOpacity={0.95} onPress={() => onOpenPost(featuredPost)}>
            <ImageBackground
              source={{ uri: FEATURED_STORY.image }}
              imageStyle={styles.featuredImage}
              style={styles.featuredCard}
            >
              <View style={styles.featuredOverlay} />
              <View style={styles.livePill}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>LIVE</Text>
              </View>
              <View style={styles.featuredBrandRow}>
                <View style={styles.brandBadge}>
                  <Text style={styles.brandBadgeText}>ZEE</Text>
                </View>
                <Text style={styles.brandText}>NEWS</Text>
              </View>
              <Text style={styles.featuredTitle}>{FEATURED_STORY.title}</Text>
              <Text style={styles.featuredPager}>...</Text>
            </ImageBackground>
          </TouchableOpacity>

          <View style={styles.pollCard}>
            <Text style={styles.pollTitle}>{POLL.title}</Text>
            {POLL.options.map((option) => (
              <View key={option} style={styles.pollOption}>
                <View style={styles.radioOuter}>
                  <View style={styles.radioInner} />
                </View>
                <Text style={styles.pollOptionText}>{option}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.resultsButton}>
              <Text style={styles.resultsButtonText}>See Results</Text>
            </TouchableOpacity>
          </View>

          {POSTS.map((post) => (
            <PostCard key={post.id} post={post} onPress={onOpenPost} />
          ))}
        </ScrollView>

        <View
          style={[
            styles.bottomBar,
            {
              height: 66 + Math.max(insets.bottom, 12),
              paddingBottom: Math.max(insets.bottom, 12),
            },
          ]}
        >
          <TouchableOpacity style={styles.bottomItem}>
            <Ionicons name="home" size={19} color="#1da2ff" />
            <Text style={[styles.bottomLabel, styles.bottomLabelActive]}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.bottomItem}>
            <Ionicons name="compass-outline" size={19} color="#8d98a7" />
            <Text style={styles.bottomLabel}>Explore</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.createButton}>
            <Ionicons name="add" size={28} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.bottomItem}>
            <Ionicons name="chatbubble-ellipses-outline" size={19} color="#8d98a7" />
            <Text style={styles.bottomLabel}>Inbox</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.bottomItem}>
            <Ionicons name="person-outline" size={19} color="#8d98a7" />
            <Text style={styles.bottomLabel}>Profile</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  screen: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 12,
  },
  iconButton: {
    width: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: 4,
  },
  locationText: {
    fontSize: 12.5,
    color: '#262626',
    fontWeight: '600',
    marginLeft: 4,
    marginRight: 3,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  coinPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#f1d585',
    borderRadius: 18,
    paddingHorizontal: 10,
    paddingVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  coinText: {
    marginLeft: 6,
    fontSize: 15,
    color: '#545454',
    fontWeight: '700',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 138,
  },
  tabsRow: {
    paddingTop: 6,
    paddingBottom: 18,
    gap: 22,
  },
  tabItem: {
    alignItems: 'center',
  },
  tabText: {
    color: '#c7c7c7',
    fontSize: 13,
    fontWeight: '700',
  },
  tabTextActive: {
    color: '#212121',
  },
  activeUnderline: {
    width: 18,
    height: 2.5,
    borderRadius: 10,
    backgroundColor: '#29a9ff',
    marginTop: 8,
  },
  featuredCard: {
    height: 196,
    borderRadius: 16,
    overflow: 'hidden',
    justifyContent: 'space-between',
    padding: 14,
    marginBottom: 16,
  },
  featuredImage: {
    borderRadius: 16,
  },
  featuredOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(76, 16, 93, 0.42)',
  },
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#ff3b30',
    marginRight: 5,
  },
  liveText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  featuredBrandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 40,
  },
  brandBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#e9292d',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 5,
  },
  brandBadgeText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 18,
  },
  brandText: {
    fontSize: 28,
    color: '#ff4949',
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  featuredTitle: {
    color: '#ffffff',
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '800',
    maxWidth: '84%',
  },
  featuredPager: {
    color: '#fff',
    alignSelf: 'center',
    letterSpacing: 3,
    fontWeight: '700',
    marginTop: -4,
  },
  pollCard: {
    backgroundColor: '#f7f7f7',
    borderRadius: 16,
    paddingHorizontal: 15,
    paddingTop: 16,
    paddingBottom: 14,
    marginBottom: 16,
  },
  pollTitle: {
    fontSize: 18,
    lineHeight: 24,
    color: '#1f1f1f',
    fontWeight: '800',
    marginBottom: 14,
  },
  pollOption: {
    height: 34,
    borderRadius: 17,
    backgroundColor: '#ececec',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  radioOuter: {
    width: 15,
    height: 15,
    borderRadius: 8,
    borderWidth: 1.2,
    borderColor: '#bebebe',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
    backgroundColor: '#f8f8f8',
  },
  radioInner: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#e0e0e0',
  },
  pollOptionText: {
    color: '#5c5c5c',
    fontSize: 12.5,
    fontWeight: '600',
  },
  resultsButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#26a7ff',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
    marginTop: 4,
  },
  resultsButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  postCard: {
    marginBottom: 18,
  },
  postImage: {
    width: '100%',
    height: 190,
    borderRadius: 14,
    marginBottom: 10,
  },
  postContent: {
    paddingHorizontal: 2,
  },
  postTitle: {
    fontSize: 16,
    lineHeight: 21,
    color: '#202020',
    fontWeight: '800',
    marginBottom: 6,
  },
  postMeta: {
    fontSize: 11.5,
    color: '#9ca0a6',
    fontWeight: '600',
    marginBottom: 7,
  },
  dot: {
    color: '#c1c5cb',
  },
  postExcerpt: {
    fontSize: 11.8,
    lineHeight: 17,
    color: '#9da1a7',
  },
  postFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingHorizontal: 2,
  },
  statGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  statAction: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statActionText: {
    marginLeft: 5,
    fontSize: 11.5,
    fontWeight: '700',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 12,
    paddingTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 18,
    borderTopWidth: 1,
    borderTopColor: '#eef1f5',
  },
  bottomItem: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 52,
  },
  bottomLabel: {
    fontSize: 10,
    color: '#98a0a8',
    marginTop: 2,
    fontWeight: '700',
  },
  bottomLabelActive: {
    color: '#1da2ff',
  },
  createButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#25a9ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -20,
    shadowColor: '#25a9ff',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10,
  },
});

export default HomeFeedScreen;
