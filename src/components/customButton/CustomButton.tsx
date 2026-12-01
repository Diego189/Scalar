import { Button } from 'react-native-paper'
import {StyleProp, StyleSheet, TextStyle, ViewStyle} from 'react-native'
import {theme} from "@/shared/theme";
import {ComponentProps, useState} from "react";

type buttonProps = {
    label: string;
    onPress?: () => void;
    mode?: "sm" | "md" | "lg"
    icon?: ComponentProps<typeof Button>["icon"];
    textColor?: string;
    overrideStyles?: StyleProp<ViewStyle>;
    labelStyle?: StyleProp<TextStyle>;
}

export const CustomButton = ({ label, onPress, mode = 'md', icon, textColor = "white", overrideStyles, labelStyle }: buttonProps) => {
    const [pressed, setPressed] = useState(false);
    const currentButtonStyle = [styles[mode], { transform: [{ scale: pressed ? 0.97 : 1 }] }];
    const currentTextColor = mode !== "lg" ? theme.colors.primary : textColor
    return (
        <Button
            onPressIn={() => setPressed(true)}
            onPressOut={() => setPressed(false)}
            onPress={onPress}
            contentStyle={overrideStyles}
            style={currentButtonStyle}
            icon={icon}
            textColor={currentTextColor}
            labelStyle={labelStyle}
        >
            {label}
        </Button>
    )
}

const styles = StyleSheet.create({
    sm: {
        backgroundColor: 'transparent',
        borderColor: 'lightgrey',
        borderWidth: 1,
        borderRadius: 10,
    },
    md: {
        backgroundColor: 'transparent',
        borderColor: 'lightgrey',
        borderWidth: 1,
        borderRadius: 10,
    },
    lg: {
        backgroundColor: theme.colors.primary,
        borderRadius: 10,
    }
})