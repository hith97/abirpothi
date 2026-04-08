import React from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const PostDetailScreen = ({ post, onBack }) => {
  if (!post) {
    return null;
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton} onPress={onBack}>
          <Ionicons name="chevron-back" size={24} color="#202020" />
        </TouchableOpacity>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="bookmark-outline" size={22} color="#202020" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="share-outline" size={22} color="#202020" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Image source={{ uri: post.image }} style={styles.heroImage} />

        <Text style={styles.title}>{post.title}</Text>

        <View style={styles.authorRow}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
            }}
            style={styles.avatar}
          />
          <View style={styles.authorTextWrap}>
            <Text style={styles.authorName}>By Andy Corbley</Text>
          </View>
          <Text style={styles.timeText}>1hr ago</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.detailAction}>
            <Ionicons name="chatbubble-outline" size={21} color="#303030" />
            <Text style={styles.detailActionText}>8 comments</Text>
          </View>
          <View style={styles.detailAction}>
            <Ionicons name="heart-outline" size={22} color="#303030" />
            <Text style={styles.detailActionText}>34 likes</Text>
          </View>
          <View style={styles.detailAction}>
            <Ionicons name="share-social-outline" size={21} color="#303030" />
            <Text style={styles.detailActionText}>Share</Text>
          </View>
        </View>

        {post.content.map((paragraph) => (
          <Text key={paragraph} style={styles.paragraph}>
            {paragraph}
          </Text>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.floatingUpButton} onPress={onBack}>
        <Ionicons name="arrow-up" size={23} color="#202020" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 10,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingBottom: 60,
  },
  heroImage: {
    width: '100%',
    height: 254,
    marginBottom: 14,
  },
  title: {
    fontSize: 22,
    lineHeight: 31,
    fontWeight: '800',
    color: '#181818',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 18,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  authorTextWrap: {
    flex: 1,
  },
  authorName: {
    fontSize: 18,
    color: '#8f8f8f',
    fontWeight: '600',
  },
  timeText: {
    fontSize: 16,
    color: '#7f7f7f',
    fontWeight: '500',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 18,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#efefef',
  },
  detailAction: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailActionText: {
    fontSize: 16,
    color: '#303030',
    fontWeight: '500',
    marginLeft: 8,
  },
  paragraph: {
    fontSize: 18,
    lineHeight: 31,
    color: '#2c2c2c',
    paddingHorizontal: 16,
    marginBottom: 22,
  },
  floatingUpButton: {
    position: 'absolute',
    right: 18,
    bottom: 20,
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    borderColor: '#202020',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default PostDetailScreen;
