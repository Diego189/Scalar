import { useState } from 'react';
import {
    Platform,
    ScrollView,
    StyleSheet,
    TextInput,
    View,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import {theme} from "@/shared/theme";

export type MatrixData = string[][];

type MatrixValuesProps = {
    value: MatrixData;
    onChange: (value: MatrixData) => void;
    editable?: boolean;
    cellWidth?: number;
};

export function MatrixValues({
                                 value,
                                 onChange,
                                 editable = true,
                                 cellWidth = 72,
                             }: MatrixValuesProps) {
    const { colors } = useTheme();
    const [focusedCell, setFocusedCell] = useState<string | null>(null);

    function updateCell(rowIndex: number, columnIndex: number, text: string) {
        // Allow incomplete numbers while typing, including '', '-', and '0.'.
        if (!/^-?\d*(\.\d*)?$/.test(text)) return;

        onChange(
            value.map((row, currentRow) =>
                currentRow === rowIndex
                    ? row.map((cell, currentColumn) =>
                        currentColumn === columnIndex ? text : cell,
                    )
                    : row,
            ),
        );
    }

    return (
        <ScrollView
            horizontal
            style={styles.container}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
        >
            <View style={styles.grid}>
                {value.map((row, rowIndex) => (
                    <View key={rowIndex} style={styles.row}>
                        {row.map((cell, columnIndex) => {
                            const cellKey = `${rowIndex}:${columnIndex}`;
                            const isFocused = focusedCell === cellKey;

                            return (
                                <TextInput
                                    key={columnIndex}
                                    value={cell}
                                    editable={editable}
                                    onChangeText={(text) => updateCell(rowIndex, columnIndex, text)}
                                    onFocus={() => setFocusedCell(cellKey)}
                                    onBlur={() => setFocusedCell(null)}
                                    // Keep minus and decimal characters available on the keyboard.
                                    keyboardType={Platform.OS === 'ios' ? 'numbers-and-punctuation' : 'default'}
                                    underlineColorAndroid="transparent"
                                    selectionColor={theme.colors.primary}
                                    accessibilityLabel={`Row ${rowIndex + 1}, column ${columnIndex + 1}`}
                                    style={[
                                        styles.cell,
                                        {
                                            width: cellWidth,
                                            color: "black",
                                            borderColor: isFocused ? theme.colors.primary : 'transparent',
                                            backgroundColor: isFocused ? theme.colors.primary : 'transparent',
                                        },
                                    ]}
                                />
                            );
                        })}
                    </View>
                ))}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 0, flexShrink: 1 },
    scrollContent: { flexGrow: 1, justifyContent: 'center', padding: 4 },
    grid: { gap: 8 },
    row: { flexDirection: 'row', gap: 8 },
    cell: {
        height: 48,
        borderWidth: 2,
        borderRadius: 8,
        paddingHorizontal: 4,
        paddingVertical: 0,
        fontSize: 24,
        fontWeight: '600',
        textAlign: 'center',
        textAlignVertical: 'center',
    },
});
