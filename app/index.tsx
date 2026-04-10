import React from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons, AntDesign, Feather, FontAwesome5 } from '@expo/vector-icons';

function HeaderSection() {
  return (
    <View style={styles.bloco1}>
      <View style={styles.headerTop}>
        <View style={styles.avatarCircle} />
        <View style={styles.headerRight}>
          <View style={styles.headerRect} />
          <Ionicons name="chatbox-outline" size={24} color="white" />
          <AntDesign name="menu" size={24} color="white" />
          <View style={styles.headerRect} />
        </View>
      </View>
      <View style={styles.searchBar}>
        <Ionicons name="flag" size={28} color="#4b1d82" />
      </View>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <HeaderSection />
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <View style={styles.topPillRow}>
          <View style={styles.topPillLeft} />
          <Feather name="chevron-right" size={20} color="#a0a0a0" />
        </View>

        <View style={styles.toggleRow}>
          <View style={styles.toggleBtn}>
            <View style={[styles.toggleDot, { backgroundColor: '#fde047' }]} />
            <Feather name="plus" size={16} color="#a0a0a0" />
          </View>
          <View style={styles.toggleBtn}>
            <View style={[styles.toggleDot, { backgroundColor: '#38bdf8' }]} />
            <Feather name="plus" size={16} color="#a0a0a0" />
          </View>
          <View style={styles.toggleBtnEmpty} />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storyScroll}>
          {[1, 2, 3, 4, 5].map((item) => (
            <View key={item} style={styles.storyItem}>
              <View style={styles.storyCircle} />
              <View style={styles.storyLine} />
              <View style={styles.storyLine} />
            </View>
          ))}
        </ScrollView>

        <View style={styles.actionCard}>
          <Feather name="chevron-right" size={24} color="#a855f7" />
        </View>

        <View style={styles.actionCard}>
          <Ionicons name="sync" size={24} color="#a855f7" />
        </View>

        <View style={styles.pagination}>
          <View style={styles.pageDotActive} />
          <View style={styles.pageDotInactive} />
          <View style={styles.pageDotInactive} />
        </View>

        <View style={styles.bottomPillRow}>
          <View style={styles.bottomPillLeft} />
          <Feather name="chevron-right" size={20} color="#a0a0a0" />
        </View>
      </ScrollView>

      <View style={styles.bottomNavWrapper}>
        <View style={styles.bottomNav}>
          <View style={styles.navActiveItem}>
            <AntDesign name="swap" size={24} color="#c084fc" style={{ transform: [{ rotate: '90deg' }] }} />
          </View>
          <FontAwesome5 name="dollar-sign" size={22} color="#a0a0a0" />
          <Feather name="shopping-bag" size={22} color="#a0a0a0" />
          <Feather name="smartphone" size={22} color="#a0a0a0" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  bloco1: {
    backgroundColor: '#4b1d82',
    paddingTop: 40,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#7e42be',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  headerRect: {
    display: 'none',
  },
  searchBar: {
    backgroundColor: '#ffffff',
    height: 54,
    borderRadius: 16,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    padding: 20,
    paddingBottom: 100,
  },
  topPillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  topPillLeft: {
    flex: 1,
    height: 24,
    backgroundColor: '#d4d4d4',
    borderRadius: 12,
    marginRight: 10,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 30,
  },
  toggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#e5e5e5',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    width: 80,
  },
  toggleBtnEmpty: {
    backgroundColor: '#737373',
    borderRadius: 16,
    width: 60,
  },
  toggleDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  storyScroll: {
    marginBottom: 30,
  },
  storyItem: {
    alignItems: 'center',
    marginRight: 16,
  },
  storyCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#404040',
    marginBottom: 10,
  },
  storyLine: {
    width: 40,
    height: 6,
    backgroundColor: '#a3a3a3',
    borderRadius: 3,
    marginBottom: 4,
  },
  actionCard: {
    backgroundColor: '#404040',
    height: 80,
    borderRadius: 16,
    marginBottom: 16,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 20,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
    marginBottom: 30,
  },
  pageDotActive: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#525252',
  },
  pageDotInactive: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#737373',
  },
  bottomPillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bottomPillLeft: {
    flex: 1,
    height: 24,
    backgroundColor: '#d4d4d4',
    borderRadius: 12,
    marginRight: 10,
  },
  bottomNavWrapper: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  bottomNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#000000',
    width: '100%',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  navActiveItem: {
    backgroundColor: '#2e1065',
    width: 60,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});