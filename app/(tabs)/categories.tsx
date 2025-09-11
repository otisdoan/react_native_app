import React from "react";
import { Box, VStack, HStack, Text, ScrollView, Pressable } from "native-base";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import CategoryList from "../../src/components/common/CategoryList";

export default function CategoriesScreen() {
  const categories = [
    {
      id: 1,
      name: "Điện thoại",
      image: require("../../assets/images/icon.png"),
      color: "#ffe4e6",
    },
    {
      id: 2,
      name: "Tablet",
      image: require("../../assets/images/icon.png"),
      color: "#ffedd5",
    },
    {
      id: 3,
      name: "Laptop",
      image: require("../../assets/images/icon.png"),
      color: "#fee2e1",
    },
    {
      id: 4,
      name: "Âm thanh",
      image: require("../../assets/images/icon.png"),
      color: "#d1fae5",
    },
    {
      id: 5,
      name: "Đồng hồ",
      image: require("../../assets/images/icon.png"),
      color: "#e0e7ff",
    },
    {
      id: 6,
      name: "Camera",
      image: require("../../assets/images/icon.png"),
      color: "#e0f2fe",
    },
    {
      id: 7,
      name: "Gia dụng",
      image: require("../../assets/images/icon.png"),
      color: "#ffffff",
    },
    {
      id: 8,
      name: "Phụ kiện",
      image: require("../../assets/images/icon.png"),
      color: "#e0f2fe",
    },
    {
      id: 9,
      name: "PC, Màn hình",
      image: require("../../assets/images/icon.png"),
      color: "#fefefe",
    },
    {
      id: 10,
      name: "Tivi",
      image: require("../../assets/images/icon.png"),
      color: "#ede9fe",
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <VStack flex={1} bg="white">
        {/* Header */}
        <HStack
          px={4}
          py={3}
          alignItems="center"
          justifyContent="center"
          bg="red.600"
        >
          <Text fontSize="lg" fontWeight="bold" color="white">
            Danh mục sản phẩm
          </Text>
        </HStack>

        <ScrollView showsVerticalScrollIndicator={false} p={4}>
          <VStack space={4}>
            {/* Search */}
            <HStack
              bg="gray.100"
              p={3}
              rounded="lg"
              alignItems="center"
              space={3}
            >
              <Ionicons name="search" size={20} color="#666" />
              <Text color="gray.500" flex={1}>
                Tìm kiếm danh mục...
              </Text>
            </HStack>

            {/* Categories Grid */}
            <VStack space={4}>
              <Text fontSize="lg" fontWeight="bold">
                Tất cả danh mục
              </Text>

              <VStack space={3}>
                {Array.from({ length: Math.ceil(categories.length / 2) }).map(
                  (_, rowIndex) => (
                    <HStack key={rowIndex} space={3}>
                      {categories
                        .slice(rowIndex * 2, rowIndex * 2 + 2)
                        .map((category) => (
                          <Pressable key={category.id} flex={1}>
                            <VStack
                              bg={category.color}
                              p={4}
                              rounded="lg"
                              alignItems="center"
                              space={3}
                              borderWidth={1}
                              borderColor="gray.200"
                            >
                              <Box
                                w={16}
                                h={16}
                                bg="white"
                                rounded="full"
                                alignItems="center"
                                justifyContent="center"
                              >
                                <Ionicons
                                  name="phone-portrait-outline"
                                  size={32}
                                  color="#666"
                                />
                              </Box>
                              <Text
                                fontSize="sm"
                                fontWeight="medium"
                                textAlign="center"
                                numberOfLines={2}
                              >
                                {category.name}
                              </Text>
                            </VStack>
                          </Pressable>
                        ))}
                      {/* Fill empty space if odd number */}
                      {rowIndex === Math.ceil(categories.length / 2) - 1 &&
                        categories.length % 2 === 1 && <Box flex={1} />}
                    </HStack>
                  )
                )}
              </VStack>
            </VStack>

            {/* Popular Categories */}
            <VStack space={4}>
              <Text fontSize="lg" fontWeight="bold">
                Danh mục phổ biến
              </Text>

              <VStack space={3}>
                {[
                  { name: "iPhone", count: "120+ sản phẩm" },
                  { name: "Samsung Galaxy", count: "85+ sản phẩm" },
                  { name: "MacBook", count: "45+ sản phẩm" },
                  { name: "iPad", count: "60+ sản phẩm" },
                ].map((item, index) => (
                  <Pressable key={index}>
                    <HStack
                      bg="gray.50"
                      p={4}
                      rounded="lg"
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <VStack>
                        <Text fontSize="md" fontWeight="medium">
                          {item.name}
                        </Text>
                        <Text fontSize="sm" color="gray.500">
                          {item.count}
                        </Text>
                      </VStack>
                      <Ionicons name="chevron-forward" size={20} color="#666" />
                    </HStack>
                  </Pressable>
                ))}
              </VStack>
            </VStack>
          </VStack>
        </ScrollView>
      </VStack>
    </SafeAreaView>
  );
}
