import { StyleSheet , View } from "react-native";
import {CustomButton} from "@/components/customButton/CustomButton";
import {MatrixDimensionSelector} from "@/components/matrixDimensionSelector/MatrixDimensionSelector";
import {MatrixData, MatrixValues} from "@/components/matrixValues/MatrixValues";
import {useState} from "react";

type MatrixSelectionProps = {

}

export const MatrixSelection = ({  }: MatrixSelectionProps) => {
    const [matrix, setMatrix] = useState<MatrixData>([
        ['1', '2'],
        ['3', '4'],
    ]);

    return (
        <View style={styles.container}>
            <View style={styles.matrixDimensionsContainer}>
                <MatrixDimensionSelector label={"Rows"} value={2} onChange={() => {}}/>
                <MatrixDimensionSelector label={"Columns"} value={2} onChange={() => {}}/>
            </View>
            <View style={styles.matrixContainer}>
                <View style={[styles.bracket, styles.leftBracket]} />

                <View style={styles.matrixContent}>
                    <MatrixValues value={matrix} onChange={setMatrix} />;
                </View>

                <View style={[styles.bracket, styles.rightBracket]} />
            </View>
            <View style={styles.buttonRow}>
                <CustomButton
                    label="Paste"
                    icon="content-paste"
                    mode="sm"
                    overrideStyles={styles.button}
                />
                <View style={{ marginLeft: 16 }}>
                    <CustomButton
                        label="Clear"
                        icon="delete"
                        mode="sm"
                        overrideStyles={styles.button}
                    />
                </View>
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    buttonRow: {
        flexDirection: "row",
        paddingVertical: 10,
    },
    matrixContainer: {
        flexDirection: 'row',
        alignItems: 'stretch',
        alignSelf: 'center',
        gap: 8,
    },
    matrixContent: {
        paddingVertical: 10,
    },
    bracket: {
        width: 10,
        borderColor: '#173D33',
        borderTopWidth: 3,
        borderBottomWidth: 3,
    },
    leftBracket: {
        borderLeftWidth: 3,
    },
    rightBracket: {
        borderRightWidth: 3,
    },
    container: {
        flexDirection: "column",
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
    },
    matrixDimensionsContainer: {
        flexDirection: "row",
    },
    button: {
        width: 100,
        height: 45,
    }
});