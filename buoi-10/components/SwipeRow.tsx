import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { Animated, PanResponder, StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../theme';

const THRESHOLD = -90;

interface SwipeRowProps {
  children: ReactNode;
  onDelete: () => void;
}

// Swipe left past THRESHOLD to slide the row out and delete it
export default function SwipeRow({ children, onDelete }: SwipeRowProps) {
  const [x] = useState(() => new Animated.Value(0));

  const pan = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 10 && Math.abs(g.dx) > Math.abs(g.dy),
        onPanResponderMove: (_, g) => {
          if (g.dx < 0) {
            x.setValue(g.dx);
          } else {
            x.setValue(0);
          }
        },
        onPanResponderRelease: (_, g) => {
          if (g.dx < THRESHOLD) {
            Animated.timing(x, {
              toValue: -400,
              duration: 200,
              useNativeDriver: true,
            }).start(({ finished }) => {
              if (finished) onDelete();
            });
          } else {
            Animated.spring(x, { toValue: 0, useNativeDriver: true }).start();
          }
        },
        onPanResponderTerminate: () => {
          Animated.spring(x, { toValue: 0, useNativeDriver: true }).start();
        },
      }),
    [onDelete, x]
  );

  return (
    <View style={styles.wrap}>
      <View style={[StyleSheet.absoluteFill, styles.bg]}>
        <Text style={styles.bgText}>Xóa</Text>
      </View>
      <Animated.View style={{ transform: [{ translateX: x }] }} {...pan.panHandlers}>
        {children}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: radius.card,
    overflow: 'hidden',
  },
  bg: {
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 24,
  },
  bgText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
