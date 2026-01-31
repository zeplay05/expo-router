import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

const JobCard = ({ job, onPress }: any) => {
  // Use a more refined palette for company logos
  const colors = ['bg-indigo-500', 'bg-violet-500', 'bg-slate-700', 'bg-blue-500', 'bg-emerald-500'];
  const colorIndex = job.company.length % colors.length;
  const bgColor = colors[colorIndex];

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      className="bg-white p-6 rounded-[1.5rem] border border-slate-100 shadow-sm shadow-slate-200"
    >
      <View className="flex-row justify-between items-start mb-5">
        <View className="flex-row items-center flex-1">
          <View className={`w-14 h-14 ${bgColor} rounded-2xl items-center justify-center shadow-sm`}>
            <Text className="text-white font-bold text-xl">{job.company.charAt(0)}</Text>
          </View>
          <View className="ml-4 flex-1">
            <Text className="text-slate-900 text-lg font-bold tracking-tight" numberOfLines={1}>{job.title}</Text>
            <Text className="text-slate-500 text-sm font-medium mt-0.5">{job.company}</Text>
          </View>
        </View>
        <TouchableOpacity className="bg-slate-50 p-2 rounded-full">
          <Ionicons name="bookmark-outline" size={20} color="#64748b" />
        </TouchableOpacity>
      </View>

      <View className="flex-row items-center mb-5 flex-wrap gap-2">
        <View className="flex-row items-center bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
          <Ionicons name="location-outline" size={14} color="#64748b" />
          <Text className="text-slate-600 text-xs ml-1.5 font-medium">{job.location}</Text>
        </View>
        <View className="flex-row items-center bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
          <Ionicons name="time-outline" size={14} color="#64748b" />
          <Text className="text-slate-600 text-xs ml-1.5 font-medium">{job.type}</Text>
        </View>
      </View>

      <View className="flex-row justify-between items-center pt-5 border-t border-slate-50">
        <View>
          <Text className="text-slate-400 text-xs font-medium mb-0.5">Salary</Text>
          <Text className="text-indigo-600 font-bold text-lg">{job.salary.split(' ')[0]} <Text className="text-slate-400 font-medium text-xs">/mo</Text></Text>
        </View>
        <TouchableOpacity className="bg-slate-900 px-5 py-2.5 rounded-xl shadow-md shadow-slate-200">
          <Text className="text-white font-semibold text-xs">Apply Now</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default JobCard;