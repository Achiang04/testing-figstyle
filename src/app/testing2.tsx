import React, { useState } from 'react';
import {
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SvgXml } from 'react-native-svg';

import { IMAGE_ASSETS, SVG_ASSETS } from '@/constants/testing2-assets';

export default function Testing2Screen() {
  const router = useRouter();
  const [activeNavTab, setActiveNavTab] = useState<'Home' | 'Activities' | 'Youth' | 'Mochi'>('Home');

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Row (Frame 1000003192) */}
          <View style={styles.headerRow}>
            <View style={styles.headerTextGroup}>
              <View style={styles.titleWithBackRow}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => router.back()}
                  style={styles.backButton}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Text style={styles.backArrowText}>‹</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Good Morning, John</Text>
              </View>
              <Text style={styles.headerSubtitle}>
                Here’s what needs your attention today.
              </Text>
            </View>

            <TouchableOpacity activeOpacity={0.8} style={styles.headerAvatarWrapper}>
              <Image
                source={{ uri: IMAGE_ASSETS['frame-1000002804-473911422'] }}
                style={styles.headerAvatar}
                resizeMode="cover"
              />
            </TouchableOpacity>
          </View>

          {/* Card 1 - Youths at Risk (Card - Home) */}
          <View style={styles.riskCard}>
            {/* Background Illustration */}
            <View style={styles.riskIllustrationWrapper} pointerEvents="none">
              <SvgXml
                xml={SVG_ASSETS['illustrations-I412123046290810538']}
                width={137.1}
                height={214.8}
              />
            </View>

            <Text style={styles.cardHeaderTitle}>Youths at Risk</Text>

            <View style={styles.sectionHighRisk}>
              <Text style={styles.riskSubtitle}>4 Youths at High Risk</Text>
              <View style={styles.avatarList}>
                <Image
                  source={{ uri: IMAGE_ASSETS['avatar-I412123046338621795339015444'] }}
                  style={[styles.riskAvatar, { zIndex: 4 }]}
                  resizeMode="cover"
                />
                <Image
                  source={{ uri: IMAGE_ASSETS['avatar-I412123046338621795339015445'] }}
                  style={[styles.riskAvatar, styles.overlappingAvatar, { zIndex: 3 }]}
                  resizeMode="cover"
                />
                <Image
                  source={{ uri: IMAGE_ASSETS['avatar-I412123046338621795339015446'] }}
                  style={[styles.riskAvatar, styles.overlappingAvatar, { zIndex: 2 }]}
                  resizeMode="cover"
                />
                <Image
                  source={{ uri: IMAGE_ASSETS['avatar-I412123046338621795339015460'] }}
                  style={[styles.riskAvatar, styles.overlappingAvatar, { zIndex: 1 }]}
                  resizeMode="cover"
                />
              </View>
            </View>
          </View>

          {/* Card 2 - Bad Mooders (Card - Home) */}
          <View style={styles.moodCard}>
            {/* Background Illustration */}
            <View style={styles.moodIllustrationWrapper} pointerEvents="none">
              <SvgXml
                xml={SVG_ASSETS['illustrations-I412123047290810572']}
                width={154}
                height={219.9}
              />
            </View>

            <Text style={styles.cardHeaderTitle}>Bad Mooders</Text>

            <View style={styles.sectionLowMood}>
              <Text style={styles.riskSubtitle}>3 Youths with Low Mood</Text>
              <View style={styles.avatarList}>
                <Image
                  source={{ uri: IMAGE_ASSETS['avatar-I412123047338621819339015369'] }}
                  style={[styles.moodAvatar, { zIndex: 3 }]}
                  resizeMode="cover"
                />
                <Image
                  source={{ uri: IMAGE_ASSETS['avatar-I412123047338621819339015382'] }}
                  style={[styles.moodAvatar, styles.overlappingAvatar, { zIndex: 2 }]}
                  resizeMode="cover"
                />
                <Image
                  source={{ uri: IMAGE_ASSETS['avatar-I412123047338621819339015387'] }}
                  style={[styles.moodAvatar, styles.overlappingAvatar, { zIndex: 1 }]}
                  resizeMode="cover"
                />
              </View>
            </View>
          </View>

          {/* Card 3 - Journal Entries (Card - Home) */}
          <View style={styles.journalCard}>
            {/* Background Illustration */}
            <View style={styles.journalIllustrationWrapper} pointerEvents="none">
              <SvgXml
                xml={SVG_ASSETS['illustrations-I412123048290810654']}
                width={136.3}
                height={201.9}
              />
            </View>

            {/* Section Journal */}
            <View style={styles.sectionJournal}>
              <Text style={styles.cardHeaderTitle}>Journal Entries</Text>
              <TouchableOpacity activeOpacity={0.7}>
                <Text style={styles.journalViewAll}>View All</Text>
              </TouchableOpacity>
            </View>

            {/* Card List */}
            <View style={styles.journalCardList}>
              {/* Journal Flag Card 1: Jordan M. */}
              <TouchableOpacity activeOpacity={0.8} style={styles.journalFlagCard}>
                <View style={styles.journalFlagRow}>
                  {/* Initial Avatar CT */}
                  <View style={styles.ctAvatarCircle}>
                    <Text style={styles.ctAvatarText}>CT</Text>
                  </View>

                  <View style={styles.journalContentCol}>
                    <Text style={styles.journalAuthorName}>Jordan M.</Text>
                    <Text style={styles.journalQuoteText}>‘Feeling hopeless and sad’</Text>
                    <View style={styles.urgentBadge}>
                      <Text style={styles.urgentBadgeText}>Urgent</Text>
                    </View>
                  </View>

                  <View style={styles.chevronWrapper}>
                    <SvgXml
                      xml={SVG_ASSETS['icon-I412123048302319879302319940']}
                      width={20}
                      height={20}
                    />
                  </View>
                </View>
              </TouchableOpacity>

              {/* Journal Flag Card 2: Alex S. */}
              <TouchableOpacity activeOpacity={0.8} style={styles.journalFlagCard}>
                <View style={styles.journalFlagRow}>
                  {/* Avatar Alex S. */}
                  <Image
                    source={{ uri: IMAGE_ASSETS['avatar-I412123048302319976339015473'] }}
                    style={styles.journalAvatarImage}
                    resizeMode="cover"
                  />

                  <View style={styles.journalContentCol}>
                    <Text style={styles.journalAuthorName}>Alex S.</Text>
                    <Text style={styles.journalQuoteText}>‘my mom should’nt know this...</Text>
                    <View style={styles.urgentBadge}>
                      <Text style={styles.urgentBadgeText}>Urgent</Text>
                    </View>
                  </View>

                  <View style={styles.chevronWrapper}>
                    <SvgXml
                      xml={SVG_ASSETS['icon-I412123048302319976302319940']}
                      width={20}
                      height={20}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Group - Activity (Recent Activity) */}
          <View style={styles.activityGroup}>
            {/* Section Activity */}
            <View style={styles.activityHeaderRow}>
              <Text style={styles.activityTitle}>Recent Activity</Text>
              <TouchableOpacity activeOpacity={0.7}>
                <Text style={styles.activityViewAll}>View All</Text>
              </TouchableOpacity>
            </View>

            {/* Card List */}
            <View style={styles.activityCardList}>
              {/* Activity Item 1: Jordan M. */}
              <TouchableOpacity activeOpacity={0.8} style={styles.activityCard}>
                <Image
                  source={{ uri: IMAGE_ASSETS['avatar-I41212304928978162339016156'] }}
                  style={styles.activityAvatar}
                  resizeMode="cover"
                />
                <View style={styles.activityContentCol}>
                  <Text style={styles.activityAuthorName}>Jordan M.</Text>
                  <Text style={styles.activityDescription}>Submitted a journal</Text>
                </View>
                <View style={styles.activityTimeContainer}>
                  <Text style={styles.activityTimeTextMuted}>10:30 AM</Text>
                </View>
              </TouchableOpacity>

              {/* Activity Item 2: Alex R. */}
              <TouchableOpacity activeOpacity={0.8} style={styles.activityCard}>
                <Image
                  source={{ uri: IMAGE_ASSETS['avatar-I41212304928978163339016156'] }}
                  style={styles.activityAvatar}
                  resizeMode="cover"
                />
                <View style={styles.activityContentCol}>
                  <Text style={styles.activityAuthorName}>Alex R.</Text>
                  <Text style={styles.activityDescription}>Update mood to Unhappy</Text>
                </View>
                <View style={styles.activityTimeContainer}>
                  <Text style={styles.activityTimeTextDark}>09:30 AM</Text>
                </View>
              </TouchableOpacity>

              {/* Activity Item 3: Tyler K. */}
              <TouchableOpacity activeOpacity={0.8} style={styles.activityCard}>
                <Image
                  source={{ uri: IMAGE_ASSETS['avatar-I41212304928978164339016156'] }}
                  style={styles.activityAvatar}
                  resizeMode="cover"
                />
                <View style={styles.activityContentCol}>
                  <Text style={styles.activityAuthorName}>Tyler K.</Text>
                  <Text style={styles.activityDescription}>Added a new sleep record.</Text>
                </View>
                <View style={styles.activityTimeContainer}>
                  <Text style={styles.activityTimeTextDark}>08:30 AM</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* BottomNav */}
        <View style={styles.bottomNav}>
          {/* Tab 1: Home */}
          <TouchableOpacity
            style={styles.bottomNavButton}
            activeOpacity={0.7}
            onPress={() => setActiveNavTab('Home')}
          >
            <SvgXml
              xml={SVG_ASSETS['container-I412123050289910150289910139']}
              width={36}
              height={36}
            />
            <Text
              style={[
                styles.bottomNavLabel,
                activeNavTab === 'Home' ? styles.bottomNavLabelActive : styles.bottomNavLabelInactive,
              ]}
            >
              Home
            </Text>
          </TouchableOpacity>

          {/* Tab 2: Activities */}
          <TouchableOpacity
            style={styles.bottomNavButton}
            activeOpacity={0.7}
            onPress={() => setActiveNavTab('Activities')}
          >
            <SvgXml
              xml={SVG_ASSETS['container-I412123050289910182289910146']}
              width={36}
              height={36}
            />
            <Text
              style={[
                styles.bottomNavLabel,
                activeNavTab === 'Activities' ? styles.bottomNavLabelActive : styles.bottomNavLabelInactive,
              ]}
            >
              Activities
            </Text>
          </TouchableOpacity>

          {/* Tab 3: Youth */}
          <TouchableOpacity
            style={styles.bottomNavButton}
            activeOpacity={0.7}
            onPress={() => {
              setActiveNavTab('Youth');
              router.push('/testing1' as any);
            }}
          >
            <SvgXml
              xml={SVG_ASSETS['container-I412123050289910187289910146']}
              width={36}
              height={36}
            />
            <Text
              style={[
                styles.bottomNavLabel,
                activeNavTab === 'Youth' ? styles.bottomNavLabelActive : styles.bottomNavLabelInactive,
              ]}
            >
              Youth
            </Text>
          </TouchableOpacity>

          {/* Tab 4: Mochi */}
          <TouchableOpacity
            style={styles.bottomNavButton}
            activeOpacity={0.7}
            onPress={() => setActiveNavTab('Mochi')}
          >
            <SvgXml
              xml={SVG_ASSETS['container-I412123050289910192289910146']}
              width={36}
              height={36}
            />
            <Text
              style={[
                styles.bottomNavLabel,
                activeNavTab === 'Mochi' ? styles.bottomNavLabelActive : styles.bottomNavLabelInactive,
              ]}
            >
              Mochi
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FAF6F2',
  },
  container: {
    flex: 1,
    backgroundColor: '#FAF6F2',
    position: 'relative',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 24,
    paddingHorizontal: 16,
    paddingBottom: 100, // accommodate 78px bottom nav + padding
    gap: 20,
  },

  /* Header */
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 16,
    width: '100%',
  },
  headerTextGroup: {
    flex: 1,
    gap: 8,
  },
  titleWithBackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  backButton: {
    paddingHorizontal: 4,
    paddingVertical: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrowText: {
    fontSize: 28,
    fontWeight: '300',
    color: '#1A1A1A',
    lineHeight: 30,
    marginTop: -2,
  },
  headerTitle: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontSize: 24,
    lineHeight: 32,
    fontWeight: '700',
    color: '#000000',
  },
  headerSubtitle: {
    fontFamily: Platform.select({ ios: 'Inter', default: undefined }),
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '400',
    color: '#000000',
  },
  headerAvatarWrapper: {
    width: 54,
    height: 54,
    borderRadius: 27,
    overflow: 'hidden',
  },
  headerAvatar: {
    width: 54,
    height: 54,
  },

  /* Card 1 - Youths at Risk */
  riskCard: {
    backgroundColor: '#FF979C',
    borderRadius: 16,
    padding: 16,
    overflow: 'hidden',
    position: 'relative',
    gap: 12,
    minHeight: 124,
  },
  riskIllustrationWrapper: {
    position: 'absolute',
    top: -10,
    right: -10,
  },
  cardHeaderTitle: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  sectionHighRisk: {
    gap: 8,
  },
  riskSubtitle: {
    fontFamily: Platform.select({ ios: 'Inter', default: undefined }),
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  avatarList: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  riskAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#FF979C',
  },
  overlappingAvatar: {
    marginLeft: -6,
  },

  /* Card 2 - Bad Mooders */
  moodCard: {
    backgroundColor: '#FEEECA',
    borderRadius: 16,
    padding: 16,
    overflow: 'hidden',
    position: 'relative',
    gap: 12,
    minHeight: 124,
  },
  moodIllustrationWrapper: {
    position: 'absolute',
    top: -41,
    right: -25,
  },
  sectionLowMood: {
    gap: 8,
  },
  moodAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#FEEECA',
  },

  /* Card 3 - Journal Entries */
  journalCard: {
    backgroundColor: '#F2D1F6',
    borderRadius: 16,
    padding: 16,
    overflow: 'hidden',
    position: 'relative',
    gap: 20,
  },
  journalIllustrationWrapper: {
    position: 'absolute',
    top: -16,
    right: 15,
  },
  sectionJournal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  journalViewAll: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  journalCardList: {
    gap: 12,
  },
  journalFlagCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    shadowColor: '#3C2814',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  journalFlagRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  ctAvatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FDEFE6',
    borderWidth: 2,
    borderColor: '#F6F6F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ctAvatarText: {
    fontFamily: Platform.select({ ios: 'Inter', default: undefined }),
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '700',
    color: '#CF8A61',
  },
  journalAvatarImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  journalContentCol: {
    flex: 1,
    gap: 8,
  },
  journalAuthorName: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  journalQuoteText: {
    fontFamily: Platform.select({ ios: 'Inter', default: undefined }),
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '400',
    color: '#1A1A1A',
  },
  urgentBadge: {
    backgroundColor: '#EF5659',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  urgentBadgeText: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  chevronWrapper: {
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },

  /* Activity Group */
  activityGroup: {
    gap: 12,
  },
  activityHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activityTitle: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '700',
    color: '#000000',
  },
  activityViewAll: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '500',
    color: '#000000',
  },
  activityCardList: {
    gap: 8,
  },
  activityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#3C2814',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  activityAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  activityContentCol: {
    flex: 1,
    gap: 4,
  },
  activityAuthorName: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  activityDescription: {
    fontFamily: Platform.select({ ios: 'Inter', default: undefined }),
    fontSize: 14,
    lineHeight: 16,
    fontWeight: '400',
    color: '#1A1A1A',
  },
  activityTimeContainer: {
    justifyContent: 'flex-start',
  },
  activityTimeTextMuted: {
    fontFamily: Platform.select({ ios: 'Inter', default: undefined }),
    fontSize: 12,
    color: '#6A6A6A',
  },
  activityTimeTextDark: {
    fontFamily: Platform.select({ ios: 'Inter', default: undefined }),
    fontSize: 12,
    color: '#1A1A1A',
  },

  /* Bottom Navigation */
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 78,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0EAE3',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: Platform.select({ ios: 8, default: 4 }),
  },
  bottomNavButton: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    flex: 1,
  },
  bottomNavLabel: {
    fontSize: 11,
    lineHeight: 14,
    textAlign: 'center',
  },
  bottomNavLabelActive: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '700',
    color: '#1A1A1A',
  },
  bottomNavLabelInactive: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '400',
    color: '#A7A6A2',
  },
});
