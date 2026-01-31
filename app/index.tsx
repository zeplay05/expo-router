import React, { useState } from 'react';
import { View, Text, SafeAreaView, FlatList, TextInput, TouchableOpacity, StatusBar, ScrollView, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import JobCard from 'components/JobCard';
import { jobs } from 'data/job';

// Categories for the filter pills
const CATEGORIES = ["ALL", "Frontend", "Backend", "Mobile", "DevOps", "Design", "Data"];

const Index = () => {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const { width } = useWindowDimensions();

  // Responsive thresholds
  const isDesktop = width > 1024;
  const isTablet = width > 768;
  const isSmallPhone = width < 380;

  const numColumns = isDesktop ? 3 : isTablet ? 2 : 1;
  const gap = 20; // Increased gap for better spacing
  const paddingHorizontal = 24;

  // Calculate responsive width for grid items to ensure perfect alignment
  // Max width constraint matches the layout constraint (max-w-6xl approx 1152px)
  const maxContentWidth = 1152;
  const effectiveWidth = Math.min(width, maxContentWidth);
  const availableWidth = effectiveWidth - (paddingHorizontal * 2) - (gap * (numColumns - 1));
  const cardWidth = Math.floor(availableWidth / numColumns);

  // Calculate responsive width for featured cards
  const featuredCardWidth = isDesktop ? 400 : isTablet ? 340 : width * 0.85;

  const renderHeader = () => (
    <View className="pt-6 pb-4 w-full max-w-6xl mx-auto self-center">
      {/* Top Bar: Profile & Notification */}
      <View className="flex-row justify-between items-center px-6 mb-8">
        <View className="flex-row items-center flex-1">
          <View className="w-12 h-12 bg-indigo-50 rounded-full items-center justify-center border border-indigo-100">
            <Text className="text-indigo-600 font-bold text-lg">JS</Text>
          </View>
          <View className="ml-3.5 flex-1">
            <Text className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Welcome Back</Text>
            <Text className="text-slate-900 text-xl font-bold" numberOfLines={1}>John Smith</Text>
          </View>
        </View>
        <TouchableOpacity className="bg-white p-3 rounded-full border border-slate-100 shadow-sm relative ml-2">
          <Ionicons name="notifications-outline" size={22} color="#1e293b" />
          <View className="absolute top-3 right-3.5 w-2 h-2 bg-rose-500 rounded-full border border-white" />
        </TouchableOpacity>
      </View>

      {/* Main Title */}
      <View className="px-6 mb-8">
        <Text
          style={{ fontSize: isSmallPhone ? 26 : 32 }}
          className="font-bold text-slate-900 leading-tight"
        >
          Find your{"\n"}
          <Text className="text-indigo-600">perfect job</Text> today
        </Text>
      </View>

      {/* Search Bar */}
      <View className="px-6 flex-row items-center space-x-3 mb-10 max-w-2xl">
        <View className="flex-1 flex-row items-center bg-white h-14 px-5 rounded-full border border-slate-200 shadow-sm focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500">
          <Ionicons name="search-outline" size={22} color="#94a3b8" />
          <TextInput
            placeholder="Search for jobs, companies..."
            placeholderTextColor="#94a3b8"
            className="flex-1 ml-3 text-base text-slate-900 font-medium"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity className="bg-indigo-600 h-14 w-14 items-center justify-center rounded-full shadow-lg shadow-indigo-200 active:bg-indigo-700">
          <Ionicons name="filter-outline" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Featured Jobs Section (Horizontal) */}
      <View className="mb-10">
        <View className="flex-row justify-between items-center px-6 mb-5">
          <Text className="text-lg font-bold text-slate-900">Featured Jobs</Text>
          <TouchableOpacity>
            <Text className="text-indigo-600 font-medium text-sm">See all</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 24, paddingRight: 10 }}
          snapToInterval={featuredCardWidth + 16}
          decelerationRate="fast"
        >
          {jobs.slice(0, 3).map((job) => (
            <TouchableOpacity
              key={`featured-${job.id}`}
              onPress={() => router.push(`/job/${job.id}`)}
              style={{ width: featuredCardWidth }}
              className="bg-slate-900 mr-5 p-6 rounded-[2rem] shadow-xl shadow-slate-200 h-48 justify-between relative overflow-hidden"
            >
              {/* Decorative Circle */}
              <View className="absolute -right-8 -top-8 w-32 h-32 bg-indigo-500/20 rounded-full blur-xl" />

              <View className="flex-row justify-between items-start z-10">
                <View className="bg-white/10 p-2.5 rounded-2xl backdrop-blur-sm">
                  <Ionicons name="briefcase-outline" size={24} color="white" />
                </View>
                <View className="bg-white/20 px-3 py-1 rounded-full backdrop-blur-md">
                  <Text className="text-white text-xs font-semibold">{job.type}</Text>
                </View>
              </View>

              <View className="z-10">
                <Text className="text-white text-xl font-bold mb-1.5 tracking-tight" numberOfLines={1}>{job.title}</Text>
                <Text className="text-slate-300 text-sm font-medium" numberOfLines={1}>{job.company}</Text>
              </View>

              <View className="flex-row items-center justify-between mt-2 z-10">
                <Text className="text-white font-bold text-lg">{job.salary.split(' ')[0]}</Text>
                <Text className="text-slate-400 text-xs">{job.location}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Category Filter */}
      <View className="mb-8">
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={CATEGORIES}
          keyExtractor={(item) => item}
          contentContainerStyle={{ paddingLeft: 24, paddingRight: 10 }}
          renderItem={({ item }) => {
            const isActive = activeCategory === item;
            return (
              <TouchableOpacity
                onPress={() => setActiveCategory(item)}
                className={`mr-3 px-6 py-2.5 rounded-full border ${isActive
                  ? 'bg-indigo-600 border-indigo-600 shadow-md shadow-indigo-200'
                  : 'bg-white border-slate-200'
                  }`}
              >
                <Text className={`font-semibold text-sm ${isActive ? 'text-white' : 'text-slate-600'
                  }`}>
                  {item}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      {/* Recent Jobs Title */}
      <View className="px-6 mb-4 flex-row justify-between items-center">
        <Text className="text-lg font-bold text-slate-900">Recent Jobs</Text>
        <Text className="text-sm text-slate-400 font-medium">
          {jobs.length} Found
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-slate-50 items-center">
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

      <View className="flex-1 w-full max-w-6xl">
        <FlatList
          key={numColumns} // Force re-render when columns change
          data={jobs}
          numColumns={numColumns}
          keyExtractor={(item) => item.id.toString()}
          columnWrapperStyle={numColumns > 1 ? { gap, paddingHorizontal } : undefined}
          renderItem={({ item }) => (
            <View
              style={numColumns > 1 ? { width: cardWidth, marginBottom: 20 } : undefined}
              className={numColumns === 1 ? 'px-6 mb-4' : ''}
            >
              <JobCard job={item} onPress={() => router.push(`/job/${item.id}`)} />
            </View>
          )}
          ListHeaderComponent={renderHeader}
          contentContainerStyle={{ paddingBottom: 50 }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

export default Index;
