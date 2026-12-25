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

import { IMAGE_ASSETS, SVG_ASSETS } from '@/constants/youth-profile-assets';

export default function YouthProfileScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Overview');
  const [priorityMode, setPriorityMode] = useState<'SAFE' | 'PRIORITY'>('PRIORITY');

  const tabs = ['Overview', 'Wellbeing', 'Journals', 'Care & Engagement'];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Section-Nav */}
          <View style={styles.sectionNav}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.back()}
              style={styles.backButton}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <SvgXml xml={SVG_ASSETS['icon-arrow-left-I298114674298114656']} width={24} height={24} />
            </TouchableOpacity>

            <View style={styles.navRightGroup}>
              {/* Youth Priority Toggle */}
              <View style={styles.priorityToggleContainer}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setPriorityMode('SAFE')}
                  style={[
                    styles.toggleButton,
                    priorityMode === 'SAFE' && styles.toggleButtonActiveSafe,
                  ]}
                >
                  <Text
                    style={[
                      styles.toggleTextSafe,
                      priorityMode === 'SAFE' && styles.toggleTextActiveSafe,
                    ]}
                  >
                    SAFE
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setPriorityMode('PRIORITY')}
                  style={[
                    styles.toggleButton,
                    priorityMode === 'PRIORITY' && styles.toggleButtonActivePriority,
                  ]}
                >
                  <Text
                    style={[
                      styles.toggleTextPriority,
                      priorityMode === 'PRIORITY' && styles.toggleTextActivePriority,
                    ]}
                  >
                    PRIORITY
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Edit Icon */}
              <TouchableOpacity activeOpacity={0.7} style={styles.editButton}>
                <SvgXml xml={SVG_ASSETS['icon-edit-I298114674298114657']} width={24} height={24} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Youth Details */}
          <View style={styles.youthDetailsSection}>
            <View style={styles.youthHeaderRow}>
              <Image
                source={{ uri: IMAGE_ASSETS.youthAvatar }}
                style={styles.avatarImage}
                resizeMode="cover"
              />

              <View style={styles.youthDetailsColumn}>
                <View style={styles.youthNameTimeRow}>
                  <View style={styles.nameAgeRow}>
                    <Text style={styles.youthName}>Jordan M.</Text>
                    <Text style={styles.youthAge}>10 yrs old</Text>
                  </View>
                  <View style={styles.timeRow}>
                    <SvgXml
                      xml={SVG_ASSETS['mingcute-time-line-I299320065299320024']}
                      width={14}
                      height={14}
                    />
                    <Text style={styles.timeText}>2 hrs ago</Text>
                  </View>
                </View>

                <Text style={styles.phoneText}>+65 912345678</Text>
                <Text style={styles.mochiPointsText}>Mochi Points: 10</Text>
              </View>

              <View style={styles.birthdayBadge}>
                <Text style={styles.birthdayText}>Birthday</Text>
              </View>
            </View>

            {/* Button Group */}
            <View style={styles.buttonGroup}>
              <TouchableOpacity style={styles.actionButton} activeOpacity={0.7}>
                <SvgXml
                  xml={SVG_ASSETS['ic-baseline-whatsapp-I299320065299320030']}
                  width={20}
                  height={20}
                />
                <Text style={styles.actionButtonText}>Whatsapp</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton} activeOpacity={0.7}>
                <SvgXml
                  xml={SVG_ASSETS['material-symbols-call-I299320065299320033']}
                  width={20}
                  height={20}
                />
                <Text style={styles.actionButtonText}>Call</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton} activeOpacity={0.7}>
                <SvgXml
                  xml={SVG_ASSETS['ant-design-safety-outlined-I299320065299320036']}
                  width={20}
                  height={20}
                />
                <Text style={styles.actionButtonText}>Safety Plan</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Tab Group */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabGroup}
          >
            {tabs.map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <TouchableOpacity
                  key={tab}
                  onPress={() => setActiveTab(tab)}
                  activeOpacity={0.8}
                  style={[
                    styles.tabButton,
                    isSelected ? styles.tabButtonActive : styles.tabButtonInactive,
                  ]}
                >
                  <Text
                    style={[
                      styles.tabButtonText,
                      isSelected ? styles.tabButtonTextActive : styles.tabButtonTextInactive,
                    ]}
                  >
                    {tab}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Card - Home (Summary) */}
          <View style={styles.summaryCard}>
            {/* Background Decorative Illustration */}
            <View style={styles.summaryIllustrationWrapper}>
              <SvgXml xml={SVG_ASSETS['group-1000002572-298114795']} width={144} height={105} />
            </View>

            <View style={styles.summaryTitleContainer}>
              <Text style={styles.summaryTitle}>Summary</Text>
            </View>

            {/* Inner White Card */}
            <View style={styles.summaryInnerCard}>
              {/* Risk Level Row */}
              <View style={styles.summaryRow}>
                <Text style={styles.summaryRowLabel}>Risk Level</Text>
                <View style={styles.riskBadge}>
                  <Text style={styles.riskBadgeText}>Youth at Risk</Text>
                </View>
              </View>

              {/* Mood Row */}
              <View style={styles.summaryRow}>
                <Text style={styles.summaryRowLabel}>Mood</Text>
                <View style={styles.moodContainer}>
                  <SvgXml xml={SVG_ASSETS['mood-298114987']} width={30} height={26} />
                  <Text style={styles.moodText}>Bad</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Location Card */}
          <View style={styles.locationCard}>
            <View style={styles.locationInfoColumn}>
              <Text style={styles.locationTitle}>Location</Text>
              <Text style={styles.locationSubtitle}>Youth's latest location.</Text>
            </View>

            <TouchableOpacity style={styles.locationButton} activeOpacity={0.8}>
              <SvgXml xml={SVG_ASSETS['icon-302420295']} width={16} height={16} />
              <Text style={styles.locationButtonText}>View Location</Text>
            </TouchableOpacity>
          </View>

          {/* Group - Activity (Guardian) */}
          <View style={styles.activityGroup}>
            <View style={styles.sectionActivityHeader}>
              <Text style={styles.sectionActivityTitle}>Guardian</Text>
              <TouchableOpacity activeOpacity={0.6}>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.cardList}>
              <TouchableOpacity style={styles.guardianCard} activeOpacity={0.7}>
                <View style={styles.guardianCardLeft}>
                  <Image
                    source={{ uri: IMAGE_ASSETS.guardianAvatar }}
                    style={styles.guardianAvatar}
                    resizeMode="cover"
                  />
                  <View style={styles.guardianDetails}>
                    <View style={styles.guardianNameRow}>
                      <Text style={styles.guardianName}>Sarah Williams </Text>
                      <Text style={styles.guardianRelation}>(Mother)</Text>
                    </View>
                    <Text style={styles.guardianPhone}>+65 912345678</Text>
                  </View>
                </View>
                <SvgXml
                  xml={SVG_ASSETS['icon-arrow-right-I29811471628978162291210422']}
                  width={20}
                  height={20}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Group - Activity (Recent Activity) */}
          <View style={styles.activityGroup}>
            <View style={styles.sectionActivityHeader}>
              <Text style={styles.sectionActivityTitle}>Recent Activity</Text>
              <TouchableOpacity activeOpacity={0.6}>
                <Text style={styles.viewAllText}>View All</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.cardList}>
              {/* Activity 1 */}
              <View style={styles.recentActivityCard}>
                <View style={styles.recentActivityLeft}>
                  <SvgXml
                    xml={SVG_ASSETS['icon-image-I292276832897816229227369']}
                    width={24}
                    height={24}
                  />
                  <Text style={styles.recentActivityText}>Journal Submitted</Text>
                </View>
                <Text style={styles.recentActivityTime}>10:30 AM</Text>
              </View>

              {/* Activity 2 */}
              <View style={styles.recentActivityCard}>
                <View style={styles.recentActivityLeft}>
                  <SvgXml
                    xml={SVG_ASSETS['icon-image-I292276832897816329227369']}
                    width={24}
                    height={24}
                  />
                  <Text style={styles.recentActivityText}>Mood Updated</Text>
                </View>
                <Text style={styles.recentActivityTime}>9:15 AM</Text>
              </View>

              {/* Activity 3 */}
              <View style={styles.recentActivityCard}>
                <View style={styles.recentActivityLeft}>
                  <SvgXml
                    xml={SVG_ASSETS['icon-image-I292276832897816429227369']}
                    width={24}
                    height={24}
                  />
                  <Text style={styles.recentActivityText}>Homework completed</Text>
                </View>
                <Text style={styles.recentActivityTime}>Yesterday</Text>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* BottomNav */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.bottomNavButton} activeOpacity={0.7}>
            <SvgXml
              xml={SVG_ASSETS['container-I291310675289910150289910146']}
              width={36}
              height={36}
            />
            <Text style={styles.bottomNavTextInactive}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.bottomNavButton} activeOpacity={0.7}>
            <SvgXml
              xml={SVG_ASSETS['container-I291310675289910182289910146']}
              width={36}
              height={36}
            />
            <Text style={styles.bottomNavTextInactive}>Activities</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.bottomNavButton} activeOpacity={0.7}>
            <SvgXml
              xml={SVG_ASSETS['container-I291310675289910187289910139']}
              width={36}
              height={36}
            />
            <Text style={styles.bottomNavTextActive}>Youth</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.bottomNavButton} activeOpacity={0.7}>
            <SvgXml
              xml={SVG_ASSETS['container-I291310675289910192289910146']}
              width={36}
              height={36}
            />
            <Text style={styles.bottomNavTextInactive}>Mochi</Text>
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
    paddingBottom: 110, // 100px from spec + extra buffer for bottom nav
    gap: 20,
  },

  // Section-Nav
  sectionNav: {
    width: '100%',
    height: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navRightGroup: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  priorityToggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: 'rgba(0, 0, 0, 0.08)',
    borderRadius: 999,
    padding: 2,
    alignItems: 'center',
  },
  toggleButton: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleButtonActiveSafe: {
    backgroundColor: '#E2E8F0',
  },
  toggleButtonActivePriority: {
    backgroundColor: '#FF777D',
  },
  toggleTextSafe: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '700',
    fontSize: 10,
    lineHeight: 12,
    color: '#8A8D93',
  },
  toggleTextActiveSafe: {
    color: '#1A1A1A',
  },
  toggleTextPriority: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '700',
    fontSize: 10,
    lineHeight: 12,
    color: '#8A8D93',
  },
  toggleTextActivePriority: {
    color: '#FFFFFF',
  },
  editButton: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Youth Details
  youthDetailsSection: {
    width: '100%',
    gap: 12,
  },
  youthHeaderRow: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'flex-start',
  },
  avatarImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#E2E8F0',
  },
  youthDetailsColumn: {
    flex: 1,
    gap: 4,
  },
  youthNameTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nameAgeRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  youthName: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '700',
    fontSize: 16,
    lineHeight: 20,
    color: '#1A1A1A',
  },
  youthAge: {
    fontFamily: Platform.select({ ios: 'Inter', default: undefined }),
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 16,
    color: '#1A1A1A',
  },
  timeRow: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
  timeText: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '400',
    fontSize: 12,
    lineHeight: 14,
    color: '#1A1A1A',
  },
  phoneText: {
    fontFamily: Platform.select({ ios: 'Inter', default: undefined }),
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 16,
    color: '#1A1A1A',
  },
  mochiPointsText: {
    fontFamily: Platform.select({ ios: 'Inter', default: undefined }),
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 16,
    color: '#1A1A1A',
  },
  birthdayBadge: {
    backgroundColor: '#967450',
    borderRadius: 12,
    paddingVertical: 2,
    paddingHorizontal: 8,
    alignSelf: 'flex-start',
  },
  birthdayText: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '700',
    fontSize: 10,
    lineHeight: 12,
    color: '#FFFFFF',
  },

  // Button Group
  buttonGroup: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  actionButton: {
    flex: 1,
    height: 36,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E9E7E6',
    borderRadius: 100,
    flexDirection: 'row',
    gap: 4,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '700',
    fontSize: 12,
    lineHeight: 14,
    color: '#000000',
  },

  // Tab Group
  tabGroup: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  tabButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 24,
    overflow: 'hidden',
  },
  tabButtonActive: {
    backgroundColor: '#1A1A1A',
  },
  tabButtonInactive: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E9E7E6',
  },
  tabButtonText: {
    fontSize: 12,
    lineHeight: 14,
  },
  tabButtonTextActive: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '700',
    color: '#FFFFFF',
  },
  tabButtonTextInactive: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '400',
    color: '#1A1A1A',
  },

  // Summary Card
  summaryCard: {
    width: '100%',
    backgroundColor: '#CAD6FE',
    borderRadius: 16,
    padding: 16,
    gap: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  summaryIllustrationWrapper: {
    position: 'absolute',
    right: 0,
    top: 0,
    opacity: 0.8,
  },
  summaryTitleContainer: {
    height: 24,
    justifyContent: 'center',
  },
  summaryTitle: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '700',
    fontSize: 18,
    lineHeight: 24,
    color: '#1A1A1A',
  },
  summaryInnerCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    gap: 12,
    shadowColor: 'rgba(60, 40, 20, 0.07)',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 2,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 34,
  },
  summaryRowLabel: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '700',
    fontSize: 16,
    lineHeight: 20,
    color: '#1A1A1A',
  },
  riskBadge: {
    backgroundColor: '#EF5659',
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  riskBadgeText: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '700',
    fontSize: 12,
    lineHeight: 14,
    color: '#FFFFFF',
  },
  moodContainer: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  moodText: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '700',
    fontSize: 12,
    lineHeight: 14,
    color: '#1A1A1A',
  },

  // Location Card
  locationCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    gap: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: 'rgba(60, 40, 20, 0.07)',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 2,
  },
  locationInfoColumn: {
    gap: 4,
    flex: 1,
  },
  locationTitle: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '700',
    fontSize: 16,
    lineHeight: 20,
    color: '#1A1A1A',
  },
  locationSubtitle: {
    fontFamily: Platform.select({ ios: 'Plus Jakarta Sans', default: undefined }),
    fontWeight: '400',
    fontSize: 12,
    color: '#1A1A1A',
  },
  locationButton: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#3E92FF',
    borderRadius: 100,
    alignItems: 'center',
  },
  locationButtonText: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '700',
    fontSize: 14,
    lineHeight: 16,
    color: '#FFFFFF',
  },

  // Group - Activity
  activityGroup: {
    width: '100%',
    gap: 12,
  },
  sectionActivityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 22,
  },
  sectionActivityTitle: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '700',
    fontSize: 15,
    lineHeight: 22,
    color: '#000000',
  },
  viewAllText: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '500',
    fontSize: 14,
    lineHeight: 16,
    color: '#000000',
  },
  cardList: {
    gap: 8,
    width: '100%',
  },

  // Guardian Card
  guardianCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: 'rgba(60, 40, 20, 0.07)',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 2,
  },
  guardianCardLeft: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    flex: 1,
  },
  guardianAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E2E8F0',
  },
  guardianDetails: {
    gap: 4,
    flex: 1,
  },
  guardianNameRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  guardianName: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '700',
    fontSize: 16,
    lineHeight: 20,
    color: '#1A1A1A',
  },
  guardianRelation: {
    fontFamily: Platform.select({ ios: 'Inter', default: undefined }),
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 16,
    color: '#1A1A1A',
  },
  guardianPhone: {
    fontFamily: Platform.select({ ios: 'Inter', default: undefined }),
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 16,
    color: '#1A1A1A',
  },

  // Recent Activity Card
  recentActivityCard: {
    width: '100%',
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: 'rgba(60, 40, 20, 0.07)',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 2,
  },
  recentActivityLeft: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  recentActivityText: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '700',
    fontSize: 14,
    lineHeight: 16,
    color: '#1A1A1A',
  },
  recentActivityTime: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '400',
    fontSize: 12,
    lineHeight: 14,
    color: '#1A1A1A',
  },

  // BottomNav
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 78,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0EBE6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  bottomNavButton: {
    alignItems: 'center',
    gap: 4,
  },
  bottomNavTextInactive: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '400',
    fontSize: 11,
    lineHeight: 14,
    color: '#A7A6A2',
    textAlign: 'center',
  },
  bottomNavTextActive: {
    fontFamily: Platform.select({ ios: 'Manrope', default: undefined }),
    fontWeight: '700',
    fontSize: 11,
    lineHeight: 14,
    color: '#1A1A1A',
    textAlign: 'center',
  },
});
