export class VariableMapper {

  static mapFormValuesToVariables(formValues: Record<string, any>): { variables: Record<string, { value: any }> } {
    const variables: Record<string, { value: any }> = {};

    Object.entries(formValues).forEach(([key, value]) => {
      variables[key] = { value: value };
    });

    return { variables };
  }

}
