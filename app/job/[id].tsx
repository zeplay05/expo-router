import { jobs } from 'data/job';
import { useLocalSearchParams, router } from 'expo-router';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const JobDetails = () => {
  const { id } = useLocalSearchParams();
  const job = jobs.find((j) => j.id.toString() === id);

  if (!job) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50">
        <View className="flex-1 items-center justify-center p-6">
          <Ionicons name="alert-circle-outline" size={64} color="#94a3b8" />
          <Text className="text-xl font-bold text-slate-900 mt-4">Job Not Found</Text>
          <TouchableOpacity
            onPress={() => router.back()}
            className="mt-6 bg-indigo-600 px-8 py-3 rounded-full shadow-lg shadow-indigo-200"
          >
            <Text className="text-white font-bold">Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const colors = ['bg-indigo-500', 'bg-violet-500', 'bg-slate-700', 'bg-blue-500', 'bg-emerald-500'];
  const colorIndex = job.company.length % colors.length;
  const bgColor = colors[colorIndex];

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

      {/* Custom Navigation Bar */}
      <View className="flex-row justify-between items-center px-6 py-4">
        <TouchableOpacity
          onPress={() => router.back()}
          className="bg-white p-2.5 rounded-full border border-slate-200 shadow-sm"
        >
          <Ionicons name="chevron-back" size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-slate-900">Details</Text>
        <TouchableOpacity className="bg-white p-2.5 rounded-full border border-slate-200 shadow-sm">
          <Ionicons name="share-outline" size={22} color="#1e293b" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Hero Section */}
        <View className="items-center px-6 pt-6 pb-8">
          <View className={`w-24 h-24 ${bgColor} rounded-[2rem] items-center justify-center shadow-md mb-6`}>
            <Text className="text-white font-bold text-4xl">{job.company.charAt(0)}</Text>
          </View>
          <Text className="text-2xl font-bold text-slate-900 text-center mb-2 tracking-tight">{job.title}</Text>
          <Text className="text-indigo-600 text-lg font-medium mb-8">{job.company}</Text>

          {/* Info Pills */}
          <View className="flex-row justify-center flex-wrap gap-3">
            <View className="bg-white px-5 py-2.5 rounded-full border border-slate-200 flex-row items-center shadow-sm">
              <Ionicons name="location-outline" size={16} color="#64748b" />
              <Text className="text-slate-600 font-medium ml-2 text-sm">{job.location}</Text>
            </View>
            <View className="bg-white px-5 py-2.5 rounded-full border border-slate-200 flex-row items-center shadow-sm">
              <Ionicons name="time-outline" size={16} color="#64748b" />
              <Text className="text-slate-600 font-medium ml-2 text-sm">{job.type}</Text>
            </View>
          </View>
        </View>

        {/* Content Section */}
        <View className="px-6">
          {/* Salary Card */}
          <View className="bg-slate-900 p-6 rounded-3xl flex-row justify-between items-center mb-8 shadow-xl shadow-slate-200">
            <View>
              <Text className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Monthly Salary</Text>
              <Text className="text-white text-2xl font-bold">{job.salary}</Text>
            </View>
            <View className="bg-white/10 p-3 rounded-2xl">
              <Ionicons name="wallet-outline" size={28} color="white" />
            </View>
          </View>

          {/* Description */}
          <View className="mb-8">
            <Text className="text-xl font-bold text-slate-900 mb-4">Description</Text>
            <Text className="text-slate-600 text-base leading-7">
              {job.description}
            </Text>
          </View>

          {/* Requirements */}
          <View className="mb-8">
            <Text className="text-xl font-bold text-slate-900 mb-4">Requirements</Text>
            {job.requirements.map((req, index) => (
              <View key={index} className="flex-row items-start mb-4">
                <View className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-500 mr-4" />
                <Text className="flex-1 text-slate-600 text-base leading-6">{req}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Footer Apply Button */}
      <View className="absolute bottom-0 left-0 right-0 bg-white px-6 pt-4 pb-8 border-t border-slate-100 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
        <View className="flex-row space-x-4">
          <TouchableOpacity className="w-14 h-14 bg-white rounded-2xl border border-slate-200 items-center justify-center shadow-sm">
            <Ionicons name="bookmark-outline" size={24} color="#64748b" />
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 bg-indigo-600 h-14 rounded-2xl items-center justify-center shadow-lg shadow-indigo-200 active:bg-indigo-700">
            <Text className="text-white font-bold text-lg">Apply Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default JobDetails;