import React from "react";
import {
  HStack,
  VStack,
  Text,
  Image,
  Pressable,
  ScrollView,
} from "native-base";

interface Category {
  id: number;
  name: string;
  image: any;
  color: string;
}

interface CategoryListProps {
  categories: Category[];
  onCategoryPress?: (category: Category) => void;
}

const CategoryList: React.FC<CategoryListProps> = ({
  categories,
  onCategoryPress,
}) => {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <HStack space={3} px={1}>
        {categories.map((category) => (
          <Pressable
            key={category.id}
            onPress={() => onCategoryPress?.(category)}
            minW={20}
          >
            <VStack alignItems="center" space={2}>
              <VStack
                bg={category.color}
                p={3}
                rounded="xl"
                alignItems="center"
                justifyContent="center"
                w={16}
                h={16}
              >
                <Image
                  source={category.image}
                  alt={category.name}
                  size={8}
                  resizeMode="contain"
                />
              </VStack>
              <Text
                fontSize="xs"
                textAlign="center"
                fontWeight="medium"
                numberOfLines={2}
                maxW={20}
              >
                {category.name}
              </Text>
            </VStack>
          </Pressable>
        ))}
      </HStack>
    </ScrollView>
  );
};

export default CategoryList;
