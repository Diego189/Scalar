import { MatrixOperation, operationLabels } from "@/types/matrix";
import { StyleSheet , View } from "react-native";
import {CustomButton} from "@/components/customButton/CustomButton";

type MatrixSelectionProps = {

}

export const MatrixSelection = ({  }: MatrixSelectionProps) => {
    return (
        <View style={styles.container}>
            <View style={styles.matrixDimensionsContainer}>
                <></>
            </View>
            <View style={styles.matrixContainer}>
                <View style={[styles.bracket, styles.leftBracket]} />

                <View style={styles.matrixContent}>
                    {/* Your existing matrix inputs */}
                </View>

                <View style={[styles.bracket, styles.rightBracket]} />
            </View>
            <View style={styles.buttonRow}>
                <CustomButton label={"Paste"} icon={"content-paste"} mode={"sm"} overrideStyles={styles.button}/>
                <CustomButton label={"Clear"} icon={"delete"} mode={"sm"} overrideStyles={styles.button}/>
            </View>
        </View>
    )
}


const styles = StyleSheet.create({
    buttonRow: {
      flexDirection: "row"
    },
    matrixContainer: {
        flexDirection: 'row',
        alignItems: 'stretch',
        alignSelf: 'center',
        gap: 8,
    },
    matrixContent: {
        paddingVertical: 8,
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
    },
    matrixDimensionsContainer: {

    },
    button: {
        width: 100,
        height: 45,
        justifyContent: "center"
    }
});