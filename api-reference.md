# Reference

> Source: [AmazonConfigClient](src/client.ts)

## AwsConfig

> Source: [AwsConfig](src/resources/aws-config.ts)

<details>
<summary><code>batchGetAggregateResourceConfig(request: AwsConfig.BatchGetAggregateResourceConfigRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.BatchGetAggregateResourceConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current configuration items for resources that are present in your Config aggregator. The operation also returns a list of resources that are not processed in the current request. If there are no unprocessed resources, the operation returns an empty unprocessedResourceIdentifiers list. The API does not return results for deleted resources. The API does not return tags and relationships.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.batchGetAggregateResourceConfig({
    xAmzTarget: XAmzTarget.StarlingDoveServiceBatchGetAggregateResourceConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.BatchGetAggregateResourceConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .batchGetAggregateResourceConfig({
    xAmzTarget: XAmzTarget.StarlingDoveServiceBatchGetAggregateResourceConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.batchGetAggregateResourceConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.BatchGetAggregateResourceConfigError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.batchGetAggregateResourceConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.BatchGetAggregateResourceConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetResourceConfig(request: AwsConfig.BatchGetResourceConfigRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.BatchGetResourceConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the BaseConfigurationItem for one or more requested resources. The operation also returns a list of resources that are not processed in the current request. If there are no unprocessed resources, the operation returns an empty unprocessedResourceKeys list. The API does not return results for deleted resources. The API does not return any tags for the requested resources. This information is filtered out of the supplementaryConfiguration section of the API response.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.batchGetResourceConfig({
    xAmzTarget: XAmzTargetBatchGetResourceConfig.StarlingDoveServiceBatchGetResourceConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.BatchGetResourceConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .batchGetResourceConfig({
    xAmzTarget: XAmzTargetBatchGetResourceConfig.StarlingDoveServiceBatchGetResourceConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchGetResourceConfig](src/models/xamz-target-batch-get-resource-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.batchGetResourceConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.BatchGetResourceConfigError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.batchGetResourceConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.BatchGetResourceConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAggregationAuthorization(request: AwsConfig.DeleteAggregationAuthorizationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DeleteAggregationAuthorizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the authorization granted to the specified configuration aggregator account in a specified region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.deleteAggregationAuthorization({
    xAmzTarget: XAmzTargetDeleteAggregationAuthorization.StarlingDoveServiceDeleteAggregationAuthorization,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DeleteAggregationAuthorizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .deleteAggregationAuthorization({
    xAmzTarget: XAmzTargetDeleteAggregationAuthorization.StarlingDoveServiceDeleteAggregationAuthorization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteAggregationAuthorization](src/models/xamz-target-delete-aggregation-authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.deleteAggregationAuthorization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DeleteAggregationAuthorizationError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.deleteAggregationAuthorization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DeleteAggregationAuthorizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConfigRule(request: AwsConfig.DeleteConfigRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DeleteConfigRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified Config rule and all of its evaluation results. Config sets the state of a rule to DELETING until the deletion is complete. You cannot update a rule while it is in this state. If you make a PutConfigRule or DeleteConfigRule request for the rule, you will receive a ResourceInUseException. You can check the state of a rule by using the DescribeConfigRules request. Recommendation: Consider excluding the AWS::Config::ResourceCompliance resource type from recording before deleting rules Deleting rules creates configuration items (CIs) for AWS::Config::ResourceCompliance that can affect your costs for the configuration recorder. If you are deleting rules which evaluate a large number of resource types, this can lead to a spike in the number of CIs recorded. To avoid the associated costs, you can opt to disable recording for the AWS::Config::ResourceCompliance resource type before deleting rules, and re-enable recording after the rules have been deleted. However, since deleting rules is an asynchronous process, it might take an hour or more to complete. During the time when recording is disabled for AWS::Config::ResourceCompliance, rule evaluations will not be recorde

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.deleteConfigRule({
    xAmzTarget: XAmzTargetDeleteConfigRule.StarlingDoveServiceDeleteConfigRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DeleteConfigRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .deleteConfigRule({ xAmzTarget: XAmzTargetDeleteConfigRule.StarlingDoveServiceDeleteConfigRule })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteConfigRule](src/models/xamz-target-delete-config-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.deleteConfigRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DeleteConfigRuleError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.deleteConfigRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DeleteConfigRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConfigurationAggregator(request: AwsConfig.DeleteConfigurationAggregatorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DeleteConfigurationAggregatorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified configuration aggregator and the aggregated data associated with the aggregator.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.deleteConfigurationAggregator({
    xAmzTarget: XAmzTargetDeleteConfigurationAggregator.StarlingDoveServiceDeleteConfigurationAggregator,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DeleteConfigurationAggregatorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .deleteConfigurationAggregator({
    xAmzTarget: XAmzTargetDeleteConfigurationAggregator.StarlingDoveServiceDeleteConfigurationAggregator,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteConfigurationAggregator](src/models/xamz-target-delete-configuration-aggregator.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.deleteConfigurationAggregator(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DeleteConfigurationAggregatorError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.deleteConfigurationAggregator(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DeleteConfigurationAggregatorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConfigurationRecorder(request: AwsConfig.DeleteConfigurationRecorderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DeleteConfigurationRecorderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the customer managed configuration recorder. This operation does not delete the configuration information that was previously recorded. You will be able to access the previously recorded information by using the GetResourceConfigHistory operation, but you will not be able to access this information in the Config console until you have created a new customer managed configuration recorder.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.deleteConfigurationRecorder({
    xAmzTarget: XAmzTargetDeleteConfigurationRecorder.StarlingDoveServiceDeleteConfigurationRecorder,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DeleteConfigurationRecorderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .deleteConfigurationRecorder({
    xAmzTarget: XAmzTargetDeleteConfigurationRecorder.StarlingDoveServiceDeleteConfigurationRecorder,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteConfigurationRecorder](src/models/xamz-target-delete-configuration-recorder.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.deleteConfigurationRecorder(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DeleteConfigurationRecorderError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.deleteConfigurationRecorder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DeleteConfigurationRecorderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConformancePack(request: AwsConfig.DeleteConformancePackRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DeleteConformancePackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified conformance pack and all the Config rules, remediation actions, and all evaluation results within that conformance pack. Config sets the conformance pack to DELETE_IN_PROGRESS until the deletion is complete. You cannot update a conformance pack while it is in this state. Recommendation: Consider excluding the AWS::Config::ResourceCompliance resource type from recording before deleting rules Deleting rules creates configuration items (CIs) for AWS::Config::ResourceCompliance that can affect your costs for the configuration recorder. If you are deleting rules which evaluate a large number of resource types, this can lead to a spike in the number of CIs recorded. To avoid the associated costs, you can opt to disable recording for the AWS::Config::ResourceCompliance resource type before deleting rules, and re-enable recording after the rules have been deleted. However, since deleting rules is an asynchronous process, it might take an hour or more to complete. During the time when recording is disabled for AWS::Config::ResourceCompliance, rule evaluations will not be recorded in the associated resource’s history.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.deleteConformancePack({
    xAmzTarget: XAmzTargetDeleteConformancePack.StarlingDoveServiceDeleteConformancePack,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DeleteConformancePackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .deleteConformancePack({
    xAmzTarget: XAmzTargetDeleteConformancePack.StarlingDoveServiceDeleteConformancePack,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteConformancePack](src/models/xamz-target-delete-conformance-pack.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.deleteConformancePack(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DeleteConformancePackError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.deleteConformancePack(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DeleteConformancePackError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDeliveryChannel(request: AwsConfig.DeleteDeliveryChannelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DeleteDeliveryChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the delivery channel. Before you can delete the delivery channel, you must stop the customer managed configuration recorder. You can use the StopConfigurationRecorder operation to stop the customer managed configuration recorder.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.deleteDeliveryChannel({
    xAmzTarget: XAmzTargetDeleteDeliveryChannel.StarlingDoveServiceDeleteDeliveryChannel,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DeleteDeliveryChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .deleteDeliveryChannel({
    xAmzTarget: XAmzTargetDeleteDeliveryChannel.StarlingDoveServiceDeleteDeliveryChannel,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDeliveryChannel](src/models/xamz-target-delete-delivery-channel.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.deleteDeliveryChannel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DeleteDeliveryChannelError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.deleteDeliveryChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DeleteDeliveryChannelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEvaluationResults(request: AwsConfig.DeleteEvaluationResultsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DeleteEvaluationResultsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the evaluation results for the specified Config rule. You can specify one Config rule per request. After you delete the evaluation results, you can call the StartConfigRulesEvaluation API to start evaluating your Amazon Web Services resources against the rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.deleteEvaluationResults({
    xAmzTarget: XAmzTargetDeleteEvaluationResults.StarlingDoveServiceDeleteEvaluationResults,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DeleteEvaluationResultsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .deleteEvaluationResults({
    xAmzTarget: XAmzTargetDeleteEvaluationResults.StarlingDoveServiceDeleteEvaluationResults,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteEvaluationResults](src/models/xamz-target-delete-evaluation-results.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.deleteEvaluationResults(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DeleteEvaluationResultsError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.deleteEvaluationResults(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DeleteEvaluationResultsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteOrganizationConfigRule(request: AwsConfig.DeleteOrganizationConfigRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DeleteOrganizationConfigRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified organization Config rule and all of its evaluation results from all member accounts in that organization. Only a management account and a delegated administrator account can delete an organization Config rule. When calling this API with a delegated administrator, you must ensure Organizations ListDelegatedAdministrator permissions are added. Config sets the state of a rule to DELETE_IN_PROGRESS until the deletion is complete. You cannot update a rule while it is in this state. Recommendation: Consider excluding the AWS::Config::ResourceCompliance resource type from recording before deleting rules Deleting rules creates configuration items (CIs) for AWS::Config::ResourceCompliance that can affect your costs for the configuration recorder. If you are deleting rules which evaluate a large number of resource types, this can lead to a spike in the number of CIs recorded. To avoid the associated costs, you can opt to disable recording for the AWS::Config::ResourceCompliance resource type before deleting rules, and re-enable recording after the rules have been deleted. However, since deleting rules is an asynchronous process, it might take an hour or more to complete

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.deleteOrganizationConfigRule({
    xAmzTarget: XAmzTargetDeleteOrganizationConfigRule.StarlingDoveServiceDeleteOrganizationConfigRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DeleteOrganizationConfigRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .deleteOrganizationConfigRule({
    xAmzTarget: XAmzTargetDeleteOrganizationConfigRule.StarlingDoveServiceDeleteOrganizationConfigRule,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteOrganizationConfigRule](src/models/xamz-target-delete-organization-config-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.deleteOrganizationConfigRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DeleteOrganizationConfigRuleError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.deleteOrganizationConfigRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DeleteOrganizationConfigRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteOrganizationConformancePack(request: AwsConfig.DeleteOrganizationConformancePackRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DeleteOrganizationConformancePackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified organization conformance pack and all of the Config rules and remediation actions from all member accounts in that organization. Only a management account or a delegated administrator account can delete an organization conformance pack. When calling this API with a delegated administrator, you must ensure Organizations ListDelegatedAdministrator permissions are added. Config sets the state of a conformance pack to DELETE_IN_PROGRESS until the deletion is complete. You cannot update a conformance pack while it is in this state. Recommendation: Consider excluding the AWS::Config::ResourceCompliance resource type from recording before deleting rules Deleting rules creates configuration items (CIs) for AWS::Config::ResourceCompliance that can affect your costs for the configuration recorder. If you are deleting rules which evaluate a large number of resource types, this can lead to a spike in the number of CIs recorded. To avoid the associated costs, you can opt to disable recording for the AWS::Config::ResourceCompliance resource type before deleting rules, and re-enable recording after the rules have been deleted. However, since deleting rules is an asynchronous

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.deleteOrganizationConformancePack({
    xAmzTarget:
      XAmzTargetDeleteOrganizationConformancePack.StarlingDoveServiceDeleteOrganizationConformancePack,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DeleteOrganizationConformancePackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .deleteOrganizationConformancePack({
    xAmzTarget:
      XAmzTargetDeleteOrganizationConformancePack.StarlingDoveServiceDeleteOrganizationConformancePack,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteOrganizationConformancePack](src/models/xamz-target-delete-organization-conformance-pack.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.deleteOrganizationConformancePack(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DeleteOrganizationConformancePackError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.deleteOrganizationConformancePack(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DeleteOrganizationConformancePackError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePendingAggregationRequest(request: AwsConfig.DeletePendingAggregationRequestRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DeletePendingAggregationRequestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes pending authorization requests for a specified aggregator account in a specified region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.deletePendingAggregationRequest({
    xAmzTarget: XAmzTargetDeletePendingAggregationRequest.StarlingDoveServiceDeletePendingAggregationRequest,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DeletePendingAggregationRequestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .deletePendingAggregationRequest({
    xAmzTarget: XAmzTargetDeletePendingAggregationRequest.StarlingDoveServiceDeletePendingAggregationRequest,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeletePendingAggregationRequest](src/models/xamz-target-delete-pending-aggregation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.deletePendingAggregationRequest(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DeletePendingAggregationRequestError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.deletePendingAggregationRequest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DeletePendingAggregationRequestError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRemediationConfiguration(request: AwsConfig.DeleteRemediationConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DeleteRemediationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the remediation configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.deleteRemediationConfiguration({
    xAmzTarget: XAmzTargetDeleteRemediationConfiguration.StarlingDoveServiceDeleteRemediationConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DeleteRemediationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .deleteRemediationConfiguration({
    xAmzTarget: XAmzTargetDeleteRemediationConfiguration.StarlingDoveServiceDeleteRemediationConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteRemediationConfiguration](src/models/xamz-target-delete-remediation-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.deleteRemediationConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DeleteRemediationConfigurationError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.deleteRemediationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DeleteRemediationConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRemediationExceptions(request: AwsConfig.DeleteRemediationExceptionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DeleteRemediationExceptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes one or more remediation exceptions mentioned in the resource keys. Config generates a remediation exception when a problem occurs executing a remediation action to a specific resource. Remediation exceptions blocks auto-remediation until the exception is cleared.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.deleteRemediationExceptions({
    xAmzTarget: XAmzTargetDeleteRemediationExceptions.StarlingDoveServiceDeleteRemediationExceptions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DeleteRemediationExceptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .deleteRemediationExceptions({
    xAmzTarget: XAmzTargetDeleteRemediationExceptions.StarlingDoveServiceDeleteRemediationExceptions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteRemediationExceptions](src/models/xamz-target-delete-remediation-exceptions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.deleteRemediationExceptions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DeleteRemediationExceptionsError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.deleteRemediationExceptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DeleteRemediationExceptionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteResourceConfig(request: AwsConfig.DeleteResourceConfigRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DeleteResourceConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Records the configuration state for a custom resource that has been deleted. This API records a new ConfigurationItem with a ResourceDeleted status. You can retrieve the ConfigurationItems recorded for this resource in your Config History.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.deleteResourceConfig({
    xAmzTarget: XAmzTargetDeleteResourceConfig.StarlingDoveServiceDeleteResourceConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DeleteResourceConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .deleteResourceConfig({
    xAmzTarget: XAmzTargetDeleteResourceConfig.StarlingDoveServiceDeleteResourceConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteResourceConfig](src/models/xamz-target-delete-resource-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.deleteResourceConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DeleteResourceConfigError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.deleteResourceConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DeleteResourceConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRetentionConfiguration(request: AwsConfig.DeleteRetentionConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DeleteRetentionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the retention configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.deleteRetentionConfiguration({
    xAmzTarget: XAmzTargetDeleteRetentionConfiguration.StarlingDoveServiceDeleteRetentionConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DeleteRetentionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .deleteRetentionConfiguration({
    xAmzTarget: XAmzTargetDeleteRetentionConfiguration.StarlingDoveServiceDeleteRetentionConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteRetentionConfiguration](src/models/xamz-target-delete-retention-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.deleteRetentionConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DeleteRetentionConfigurationError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.deleteRetentionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DeleteRetentionConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteStoredQuery(request: AwsConfig.DeleteStoredQueryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DeleteStoredQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the stored query for a single Amazon Web Services account and a single Amazon Web Services Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.deleteStoredQuery({
    xAmzTarget: XAmzTargetDeleteStoredQuery.StarlingDoveServiceDeleteStoredQuery,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DeleteStoredQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .deleteStoredQuery({ xAmzTarget: XAmzTargetDeleteStoredQuery.StarlingDoveServiceDeleteStoredQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteStoredQuery](src/models/xamz-target-delete-stored-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.deleteStoredQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DeleteStoredQueryError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.deleteStoredQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DeleteStoredQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deliverConfigSnapshot(request: AwsConfig.DeliverConfigSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DeliverConfigSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Schedules delivery of a configuration snapshot to the Amazon S3 bucket in the specified delivery channel. After the delivery has started, Config sends the following notifications using an Amazon SNS topic that you have specified. Notification of the start of the delivery. Notification of the completion of the delivery, if the delivery was successfully completed. Notification of delivery failure, if the delivery failed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.deliverConfigSnapshot({
    xAmzTarget: XAmzTargetDeliverConfigSnapshot.StarlingDoveServiceDeliverConfigSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DeliverConfigSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .deliverConfigSnapshot({
    xAmzTarget: XAmzTargetDeliverConfigSnapshot.StarlingDoveServiceDeliverConfigSnapshot,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeliverConfigSnapshot](src/models/xamz-target-deliver-config-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.deliverConfigSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DeliverConfigSnapshotError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.deliverConfigSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DeliverConfigSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAggregateComplianceByConfigRules(request: AwsConfig.DescribeAggregateComplianceByConfigRulesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeAggregateComplianceByConfigRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of compliant and noncompliant rules with the number of resources for compliant and noncompliant rules. Does not display rules that do not have compliance results. The results can return an empty result page, but if you have a nextToken, the results are displayed on the next page.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeAggregateComplianceByConfigRules({
    xAmzTarget:
      XAmzTargetDescribeAggregateComplianceByConfigRules.StarlingDoveServiceDescribeAggregateComplianceByConfigRules,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeAggregateComplianceByConfigRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeAggregateComplianceByConfigRules({
    xAmzTarget:
      XAmzTargetDescribeAggregateComplianceByConfigRules.StarlingDoveServiceDescribeAggregateComplianceByConfigRules,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAggregateComplianceByConfigRules](src/models/xamz-target-describe-aggregate-compliance-by-config-rules.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeAggregateComplianceByConfigRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeAggregateComplianceByConfigRulesError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeAggregateComplianceByConfigRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeAggregateComplianceByConfigRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAggregateComplianceByConformancePacks(request: AwsConfig.DescribeAggregateComplianceByConformancePacksRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeAggregateComplianceByConformancePacksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of the existing and deleted conformance packs and their associated compliance status with the count of compliant and noncompliant Config rules within each conformance pack. Also returns the total rule count which includes compliant rules, noncompliant rules, and rules that cannot be evaluated due to insufficient data. The results can return an empty result page, but if you have a nextToken, the results are displayed on the next page.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeAggregateComplianceByConformancePacks({
    xAmzTarget:
      XAmzTargetDescribeAggregateComplianceByConformancePacks.StarlingDoveServiceDescribeAggregateComplianceByConformancePacks,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeAggregateComplianceByConformancePacksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeAggregateComplianceByConformancePacks({
    xAmzTarget:
      XAmzTargetDescribeAggregateComplianceByConformancePacks.StarlingDoveServiceDescribeAggregateComplianceByConformancePacks,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAggregateComplianceByConformancePacks](src/models/xamz-target-describe-aggregate-compliance-by-conformance-packs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeAggregateComplianceByConformancePacks(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeAggregateComplianceByConformancePacksError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeAggregateComplianceByConformancePacks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeAggregateComplianceByConformancePacksError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAggregationAuthorizations(request: AwsConfig.DescribeAggregationAuthorizationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeAggregationAuthorizationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of authorizations granted to various aggregator accounts and regions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeAggregationAuthorizations({
    xAmzTarget:
      XAmzTargetDescribeAggregationAuthorizations.StarlingDoveServiceDescribeAggregationAuthorizations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeAggregationAuthorizationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeAggregationAuthorizations({
    xAmzTarget:
      XAmzTargetDescribeAggregationAuthorizations.StarlingDoveServiceDescribeAggregationAuthorizations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAggregationAuthorizations](src/models/xamz-target-describe-aggregation-authorizations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeAggregationAuthorizations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeAggregationAuthorizationsError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeAggregationAuthorizations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeAggregationAuthorizationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeComplianceByConfigRule(request: AwsConfig.DescribeComplianceByConfigRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeComplianceByConfigRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Indicates whether the specified Config rules are compliant. If a rule is noncompliant, this operation returns the number of Amazon Web Services resources that do not comply with the rule. A rule is compliant if all of the evaluated resources comply with it. It is noncompliant if any of these resources do not comply. If Config has no current evaluation results for the rule, it returns INSUFFICIENT_DATA. This result might indicate one of the following conditions: Config has never invoked an evaluation for the rule. To check whether it has, use the DescribeConfigRuleEvaluationStatus action to get the LastSuccessfulInvocationTime and LastFailedInvocationTime. The rule's Lambda function is failing to send evaluation results to Config. Verify that the role you assigned to your configuration recorder includes the config:PutEvaluations permission. If the rule is a custom rule, verify that the Lambda execution role includes the config:PutEvaluations permission. The rule's Lambda function has returned NOT_APPLICABLE for all evaluation results. This can occur if the resources were deleted or removed from the rule's scope.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeComplianceByConfigRule({
    xAmzTarget: XAmzTargetDescribeComplianceByConfigRule.StarlingDoveServiceDescribeComplianceByConfigRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeComplianceByConfigRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeComplianceByConfigRule({
    xAmzTarget: XAmzTargetDescribeComplianceByConfigRule.StarlingDoveServiceDescribeComplianceByConfigRule,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeComplianceByConfigRule](src/models/xamz-target-describe-compliance-by-config-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeComplianceByConfigRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeComplianceByConfigRuleError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeComplianceByConfigRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeComplianceByConfigRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeComplianceByResource(request: AwsConfig.DescribeComplianceByResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeComplianceByResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Indicates whether the specified Amazon Web Services resources are compliant. If a resource is noncompliant, this operation returns the number of Config rules that the resource does not comply with. A resource is compliant if it complies with all the Config rules that evaluate it. It is noncompliant if it does not comply with one or more of these rules. If Config has no current evaluation results for the resource, it returns INSUFFICIENT_DATA. This result might indicate one of the following conditions about the rules that evaluate the resource: Config has never invoked an evaluation for the rule. To check whether it has, use the DescribeConfigRuleEvaluationStatus action to get the LastSuccessfulInvocationTime and LastFailedInvocationTime. The rule's Lambda function is failing to send evaluation results to Config. Verify that the role that you assigned to your configuration recorder includes the config:PutEvaluations permission. If the rule is a custom rule, verify that the Lambda execution role includes the config:PutEvaluations permission. The rule's Lambda function has returned NOT_APPLICABLE for all evaluation results. This can occur if the resources were deleted or removed from 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeComplianceByResource({
    xAmzTarget: XAmzTargetDescribeComplianceByResource.StarlingDoveServiceDescribeComplianceByResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeComplianceByResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeComplianceByResource({
    xAmzTarget: XAmzTargetDescribeComplianceByResource.StarlingDoveServiceDescribeComplianceByResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeComplianceByResource](src/models/xamz-target-describe-compliance-by-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeComplianceByResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeComplianceByResourceError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeComplianceByResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeComplianceByResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeConfigRuleEvaluationStatus(request: AwsConfig.DescribeConfigRuleEvaluationStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeConfigRuleEvaluationStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns status information for each of your Config managed rules. The status includes information such as the last time Config invoked the rule, the last time Config failed to invoke the rule, and the related error for the last failure.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeConfigRuleEvaluationStatus({
    xAmzTarget:
      XAmzTargetDescribeConfigRuleEvaluationStatus.StarlingDoveServiceDescribeConfigRuleEvaluationStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeConfigRuleEvaluationStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeConfigRuleEvaluationStatus({
    xAmzTarget:
      XAmzTargetDescribeConfigRuleEvaluationStatus.StarlingDoveServiceDescribeConfigRuleEvaluationStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeConfigRuleEvaluationStatus](src/models/xamz-target-describe-config-rule-evaluation-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeConfigRuleEvaluationStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeConfigRuleEvaluationStatusError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeConfigRuleEvaluationStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeConfigRuleEvaluationStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeConfigRules(request: AwsConfig.DescribeConfigRulesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeConfigRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details about your Config rules.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeConfigRules({
    xAmzTarget: XAmzTargetDescribeConfigRules.StarlingDoveServiceDescribeConfigRules,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeConfigRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeConfigRules({ xAmzTarget: XAmzTargetDescribeConfigRules.StarlingDoveServiceDescribeConfigRules })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeConfigRules](src/models/xamz-target-describe-config-rules.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeConfigRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeConfigRulesError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeConfigRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeConfigRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeConfigurationAggregatorSourcesStatus(request: AwsConfig.DescribeConfigurationAggregatorSourcesStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeConfigurationAggregatorSourcesStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns status information for sources within an aggregator. The status includes information about the last time Config verified authorization between the source account and an aggregator account. In case of a failure, the status contains the related error code or message.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeConfigurationAggregatorSourcesStatus({
    xAmzTarget:
      XAmzTargetDescribeConfigurationAggregatorSourcesStatus.StarlingDoveServiceDescribeConfigurationAggregatorSourcesStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeConfigurationAggregatorSourcesStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeConfigurationAggregatorSourcesStatus({
    xAmzTarget:
      XAmzTargetDescribeConfigurationAggregatorSourcesStatus.StarlingDoveServiceDescribeConfigurationAggregatorSourcesStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeConfigurationAggregatorSourcesStatus](src/models/xamz-target-describe-configuration-aggregator-sources-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeConfigurationAggregatorSourcesStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeConfigurationAggregatorSourcesStatusError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeConfigurationAggregatorSourcesStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeConfigurationAggregatorSourcesStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeConfigurationAggregators(request: AwsConfig.DescribeConfigurationAggregatorsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeConfigurationAggregatorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details of one or more configuration aggregators. If the configuration aggregator is not specified, this operation returns the details for all the configuration aggregators associated with the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeConfigurationAggregators({
    xAmzTarget:
      XAmzTargetDescribeConfigurationAggregators.StarlingDoveServiceDescribeConfigurationAggregators,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeConfigurationAggregatorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeConfigurationAggregators({
    xAmzTarget:
      XAmzTargetDescribeConfigurationAggregators.StarlingDoveServiceDescribeConfigurationAggregators,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeConfigurationAggregators](src/models/xamz-target-describe-configuration-aggregators.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeConfigurationAggregators(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeConfigurationAggregatorsError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeConfigurationAggregators(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeConfigurationAggregatorsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeConfigurationRecorderStatus(request: AwsConfig.DescribeConfigurationRecorderStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeConfigurationRecorderStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current status of the configuration recorder you specify as well as the status of the last recording event for the configuration recorders. For a detailed status of recording events over time, add your Config events to Amazon CloudWatch metrics and use CloudWatch metrics. If a configuration recorder is not specified, this operation returns the status for the customer managed configuration recorder configured for the account, if applicable. When making a request to this operation, you can only specify one configuration recorder.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeConfigurationRecorderStatus({
    xAmzTarget:
      XAmzTargetDescribeConfigurationRecorderStatus.StarlingDoveServiceDescribeConfigurationRecorderStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeConfigurationRecorderStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeConfigurationRecorderStatus({
    xAmzTarget:
      XAmzTargetDescribeConfigurationRecorderStatus.StarlingDoveServiceDescribeConfigurationRecorderStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeConfigurationRecorderStatus](src/models/xamz-target-describe-configuration-recorder-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeConfigurationRecorderStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeConfigurationRecorderStatusError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeConfigurationRecorderStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeConfigurationRecorderStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeConfigurationRecorders(request: AwsConfig.DescribeConfigurationRecordersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeConfigurationRecordersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details for the configuration recorder you specify. If a configuration recorder is not specified, this operation returns details for the customer managed configuration recorder configured for the account, if applicable. When making a request to this operation, you can only specify one configuration recorder.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeConfigurationRecorders({
    xAmzTarget: XAmzTargetDescribeConfigurationRecorders.StarlingDoveServiceDescribeConfigurationRecorders,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeConfigurationRecordersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeConfigurationRecorders({
    xAmzTarget: XAmzTargetDescribeConfigurationRecorders.StarlingDoveServiceDescribeConfigurationRecorders,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeConfigurationRecorders](src/models/xamz-target-describe-configuration-recorders.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeConfigurationRecorders(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeConfigurationRecordersError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeConfigurationRecorders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeConfigurationRecordersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeConformancePackCompliance(request: AwsConfig.DescribeConformancePackComplianceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeConformancePackComplianceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns compliance details for each rule in that conformance pack. You must provide exact rule names.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeConformancePackCompliance({
    xAmzTarget:
      XAmzTargetDescribeConformancePackCompliance.StarlingDoveServiceDescribeConformancePackCompliance,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeConformancePackComplianceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeConformancePackCompliance({
    xAmzTarget:
      XAmzTargetDescribeConformancePackCompliance.StarlingDoveServiceDescribeConformancePackCompliance,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeConformancePackCompliance](src/models/xamz-target-describe-conformance-pack-compliance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeConformancePackCompliance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeConformancePackComplianceError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeConformancePackCompliance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeConformancePackComplianceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeConformancePackStatus(request: AwsConfig.DescribeConformancePackStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeConformancePackStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides one or more conformance packs deployment status. If there are no conformance packs then you will see an empty result.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeConformancePackStatus({
    xAmzTarget: XAmzTargetDescribeConformancePackStatus.StarlingDoveServiceDescribeConformancePackStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeConformancePackStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeConformancePackStatus({
    xAmzTarget: XAmzTargetDescribeConformancePackStatus.StarlingDoveServiceDescribeConformancePackStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeConformancePackStatus](src/models/xamz-target-describe-conformance-pack-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeConformancePackStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeConformancePackStatusError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeConformancePackStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeConformancePackStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeConformancePacks(request: AwsConfig.DescribeConformancePacksRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeConformancePacksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of one or more conformance packs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeConformancePacks({
    xAmzTarget: XAmzTargetDescribeConformancePacks.StarlingDoveServiceDescribeConformancePacks,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeConformancePacksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeConformancePacks({
    xAmzTarget: XAmzTargetDescribeConformancePacks.StarlingDoveServiceDescribeConformancePacks,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeConformancePacks](src/models/xamz-target-describe-conformance-packs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeConformancePacks(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeConformancePacksError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeConformancePacks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeConformancePacksError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDeliveryChannelStatus(request: AwsConfig.DescribeDeliveryChannelStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeDeliveryChannelStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current status of the specified delivery channel. If a delivery channel is not specified, this operation returns the current status of all delivery channels associated with the account. Currently, you can specify only one delivery channel per region in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeDeliveryChannelStatus({
    xAmzTarget: XAmzTargetDescribeDeliveryChannelStatus.StarlingDoveServiceDescribeDeliveryChannelStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeDeliveryChannelStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeDeliveryChannelStatus({
    xAmzTarget: XAmzTargetDescribeDeliveryChannelStatus.StarlingDoveServiceDescribeDeliveryChannelStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDeliveryChannelStatus](src/models/xamz-target-describe-delivery-channel-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeDeliveryChannelStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeDeliveryChannelStatusError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeDeliveryChannelStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeDeliveryChannelStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDeliveryChannels(request: AwsConfig.DescribeDeliveryChannelsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeDeliveryChannelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details about the specified delivery channel. If a delivery channel is not specified, this operation returns the details of all delivery channels associated with the account. Currently, you can specify only one delivery channel per region in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeDeliveryChannels({
    xAmzTarget: XAmzTargetDescribeDeliveryChannels.StarlingDoveServiceDescribeDeliveryChannels,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeDeliveryChannelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeDeliveryChannels({
    xAmzTarget: XAmzTargetDescribeDeliveryChannels.StarlingDoveServiceDescribeDeliveryChannels,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDeliveryChannels](src/models/xamz-target-describe-delivery-channels.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeDeliveryChannels(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeDeliveryChannelsError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeDeliveryChannels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeDeliveryChannelsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeOrganizationConfigRuleStatuses(request: AwsConfig.DescribeOrganizationConfigRuleStatusesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeOrganizationConfigRuleStatusesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides organization Config rule deployment status for an organization. The status is not considered successful until organization Config rule is successfully deployed in all the member accounts with an exception of excluded accounts. When you specify the limit and the next token, you receive a paginated response. Limit and next token are not applicable if you specify organization Config rule names. It is only applicable, when you request all the organization Config rules.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeOrganizationConfigRuleStatuses({
    xAmzTarget:
      XAmzTargetDescribeOrganizationConfigRuleStatuses.StarlingDoveServiceDescribeOrganizationConfigRuleStatuses,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeOrganizationConfigRuleStatusesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeOrganizationConfigRuleStatuses({
    xAmzTarget:
      XAmzTargetDescribeOrganizationConfigRuleStatuses.StarlingDoveServiceDescribeOrganizationConfigRuleStatuses,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeOrganizationConfigRuleStatuses](src/models/xamz-target-describe-organization-config-rule-statuses.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeOrganizationConfigRuleStatuses(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeOrganizationConfigRuleStatusesError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeOrganizationConfigRuleStatuses(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeOrganizationConfigRuleStatusesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeOrganizationConfigRules(request: AwsConfig.DescribeOrganizationConfigRulesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeOrganizationConfigRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of organization Config rules. When you specify the limit and the next token, you receive a paginated response. Limit and next token are not applicable if you specify organization Config rule names. It is only applicable, when you request all the organization Config rules. For accounts within an organization If you deploy an organizational rule or conformance pack in an organization administrator account, and then establish a delegated administrator and deploy an organizational rule or conformance pack in the delegated administrator account, you won't be able to see the organizational rule or conformance pack in the organization administrator account from the delegated administrator account or see the organizational rule or conformance pack in the delegated administrator account from organization administrator account. The DescribeOrganizationConfigRules and DescribeOrganizationConformancePacks APIs can only see and interact with the organization-related resource that were deployed from within the account calling those APIs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeOrganizationConfigRules({
    xAmzTarget: XAmzTargetDescribeOrganizationConfigRules.StarlingDoveServiceDescribeOrganizationConfigRules,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeOrganizationConfigRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeOrganizationConfigRules({
    xAmzTarget: XAmzTargetDescribeOrganizationConfigRules.StarlingDoveServiceDescribeOrganizationConfigRules,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeOrganizationConfigRules](src/models/xamz-target-describe-organization-config-rules.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeOrganizationConfigRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeOrganizationConfigRulesError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeOrganizationConfigRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeOrganizationConfigRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeOrganizationConformancePackStatuses(request: AwsConfig.DescribeOrganizationConformancePackStatusesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeOrganizationConformancePackStatusesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides organization conformance pack deployment status for an organization. The status is not considered successful until organization conformance pack is successfully deployed in all the member accounts with an exception of excluded accounts. When you specify the limit and the next token, you receive a paginated response. Limit and next token are not applicable if you specify organization conformance pack names. They are only applicable, when you request all the organization conformance packs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeOrganizationConformancePackStatuses({
    xAmzTarget:
      XAmzTargetDescribeOrganizationConformancePackStatuses.StarlingDoveServiceDescribeOrganizationConformancePackStatuses,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeOrganizationConformancePackStatusesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeOrganizationConformancePackStatuses({
    xAmzTarget:
      XAmzTargetDescribeOrganizationConformancePackStatuses.StarlingDoveServiceDescribeOrganizationConformancePackStatuses,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeOrganizationConformancePackStatuses](src/models/xamz-target-describe-organization-conformance-pack-statuses.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeOrganizationConformancePackStatuses(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeOrganizationConformancePackStatusesError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeOrganizationConformancePackStatuses(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeOrganizationConformancePackStatusesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeOrganizationConformancePacks(request: AwsConfig.DescribeOrganizationConformancePacksRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeOrganizationConformancePacksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of organization conformance packs. When you specify the limit and the next token, you receive a paginated response. Limit and next token are not applicable if you specify organization conformance packs names. They are only applicable, when you request all the organization conformance packs. For accounts within an organization If you deploy an organizational rule or conformance pack in an organization administrator account, and then establish a delegated administrator and deploy an organizational rule or conformance pack in the delegated administrator account, you won't be able to see the organizational rule or conformance pack in the organization administrator account from the delegated administrator account or see the organizational rule or conformance pack in the delegated administrator account from organization administrator account. The DescribeOrganizationConfigRules and DescribeOrganizationConformancePacks APIs can only see and interact with the organization-related resource that were deployed from within the account calling those APIs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeOrganizationConformancePacks({
    xAmzTarget:
      XAmzTargetDescribeOrganizationConformancePacks.StarlingDoveServiceDescribeOrganizationConformancePacks,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeOrganizationConformancePacksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeOrganizationConformancePacks({
    xAmzTarget:
      XAmzTargetDescribeOrganizationConformancePacks.StarlingDoveServiceDescribeOrganizationConformancePacks,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeOrganizationConformancePacks](src/models/xamz-target-describe-organization-conformance-packs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeOrganizationConformancePacks(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeOrganizationConformancePacksError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeOrganizationConformancePacks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeOrganizationConformancePacksError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePendingAggregationRequests(request: AwsConfig.DescribePendingAggregationRequestsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribePendingAggregationRequestsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all pending aggregation requests.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describePendingAggregationRequests({
    xAmzTarget:
      XAmzTargetDescribePendingAggregationRequests.StarlingDoveServiceDescribePendingAggregationRequests,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribePendingAggregationRequestsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describePendingAggregationRequests({
    xAmzTarget:
      XAmzTargetDescribePendingAggregationRequests.StarlingDoveServiceDescribePendingAggregationRequests,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribePendingAggregationRequests](src/models/xamz-target-describe-pending-aggregation-requests.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describePendingAggregationRequests(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribePendingAggregationRequestsError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describePendingAggregationRequests(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribePendingAggregationRequestsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRemediationConfigurations(request: AwsConfig.DescribeRemediationConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details of one or more remediation configurations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeRemediationConfigurations({
    xAmzTarget:
      XAmzTargetDescribeRemediationConfigurations.StarlingDoveServiceDescribeRemediationConfigurations,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeRemediationConfigurations({
    xAmzTarget:
      XAmzTargetDescribeRemediationConfigurations.StarlingDoveServiceDescribeRemediationConfigurations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRemediationConfigurations](src/models/xamz-target-describe-remediation-configurations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeRemediationConfigurations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.awsConfig.describeRemediationConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRemediationExceptions(request: AwsConfig.DescribeRemediationExceptionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeRemediationExceptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details of one or more remediation exceptions. A detailed view of a remediation exception for a set of resources that includes an explanation of an exception and the time when the exception will be deleted. When you specify the limit and the next token, you receive a paginated response. Config generates a remediation exception when a problem occurs executing a remediation action to a specific resource. Remediation exceptions blocks auto-remediation until the exception is cleared. When you specify the limit and the next token, you receive a paginated response. Limit and next token are not applicable if you request resources in batch. It is only applicable, when you request all resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeRemediationExceptions({
    xAmzTarget: XAmzTargetDescribeRemediationExceptions.StarlingDoveServiceDescribeRemediationExceptions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeRemediationExceptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeRemediationExceptions({
    xAmzTarget: XAmzTargetDescribeRemediationExceptions.StarlingDoveServiceDescribeRemediationExceptions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRemediationExceptions](src/models/xamz-target-describe-remediation-exceptions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeRemediationExceptions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeRemediationExceptionsError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeRemediationExceptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeRemediationExceptionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRemediationExecutionStatus(request: AwsConfig.DescribeRemediationExecutionStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeRemediationExecutionStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides a detailed view of a Remediation Execution for a set of resources including state, timestamps for when steps for the remediation execution occur, and any error messages for steps that have failed. When you specify the limit and the next token, you receive a paginated response.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeRemediationExecutionStatus({
    xAmzTarget:
      XAmzTargetDescribeRemediationExecutionStatus.StarlingDoveServiceDescribeRemediationExecutionStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeRemediationExecutionStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeRemediationExecutionStatus({
    xAmzTarget:
      XAmzTargetDescribeRemediationExecutionStatus.StarlingDoveServiceDescribeRemediationExecutionStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRemediationExecutionStatus](src/models/xamz-target-describe-remediation-execution-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeRemediationExecutionStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeRemediationExecutionStatusError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeRemediationExecutionStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeRemediationExecutionStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRetentionConfigurations(request: AwsConfig.DescribeRetentionConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.DescribeRetentionConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details of one or more retention configurations. If the retention configuration name is not specified, this operation returns the details for all the retention configurations for that account. Currently, Config supports only one retention configuration per region in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.describeRetentionConfigurations({
    xAmzTarget: XAmzTargetDescribeRetentionConfigurations.StarlingDoveServiceDescribeRetentionConfigurations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.DescribeRetentionConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .describeRetentionConfigurations({
    xAmzTarget: XAmzTargetDescribeRetentionConfigurations.StarlingDoveServiceDescribeRetentionConfigurations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRetentionConfigurations](src/models/xamz-target-describe-retention-configurations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.describeRetentionConfigurations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.DescribeRetentionConfigurationsError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.describeRetentionConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.DescribeRetentionConfigurationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAggregateComplianceDetailsByConfigRule(request: AwsConfig.GetAggregateComplianceDetailsByConfigRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetAggregateComplianceDetailsByConfigRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the evaluation results for the specified Config rule for a specific resource in a rule. The results indicate which Amazon Web Services resources were evaluated by the rule, when each resource was last evaluated, and whether each resource complies with the rule. The results can return an empty result page. But if you have a nextToken, the results are displayed on the next page.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getAggregateComplianceDetailsByConfigRule({
    xAmzTarget:
      XAmzTargetGetAggregateComplianceDetailsByConfigRule.StarlingDoveServiceGetAggregateComplianceDetailsByConfigRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetAggregateComplianceDetailsByConfigRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getAggregateComplianceDetailsByConfigRule({
    xAmzTarget:
      XAmzTargetGetAggregateComplianceDetailsByConfigRule.StarlingDoveServiceGetAggregateComplianceDetailsByConfigRule,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAggregateComplianceDetailsByConfigRule](src/models/xamz-target-get-aggregate-compliance-details-by-config-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getAggregateComplianceDetailsByConfigRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetAggregateComplianceDetailsByConfigRuleError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getAggregateComplianceDetailsByConfigRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetAggregateComplianceDetailsByConfigRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAggregateConfigRuleComplianceSummary(request: AwsConfig.GetAggregateConfigRuleComplianceSummaryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetAggregateConfigRuleComplianceSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the number of compliant and noncompliant rules for one or more accounts and regions in an aggregator. The results can return an empty result page, but if you have a nextToken, the results are displayed on the next page.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getAggregateConfigRuleComplianceSummary({
    xAmzTarget:
      XAmzTargetGetAggregateConfigRuleComplianceSummary.StarlingDoveServiceGetAggregateConfigRuleComplianceSummary,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetAggregateConfigRuleComplianceSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getAggregateConfigRuleComplianceSummary({
    xAmzTarget:
      XAmzTargetGetAggregateConfigRuleComplianceSummary.StarlingDoveServiceGetAggregateConfigRuleComplianceSummary,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAggregateConfigRuleComplianceSummary](src/models/xamz-target-get-aggregate-config-rule-compliance-summary.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getAggregateConfigRuleComplianceSummary(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetAggregateConfigRuleComplianceSummaryError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getAggregateConfigRuleComplianceSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetAggregateConfigRuleComplianceSummaryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAggregateConformancePackComplianceSummary(request: AwsConfig.GetAggregateConformancePackComplianceSummaryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetAggregateConformancePackComplianceSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the count of compliant and noncompliant conformance packs across all Amazon Web Services accounts and Amazon Web Services Regions in an aggregator. You can filter based on Amazon Web Services account ID or Amazon Web Services Region. The results can return an empty result page, but if you have a nextToken, the results are displayed on the next page.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getAggregateConformancePackComplianceSummary({
    xAmzTarget:
      XAmzTargetGetAggregateConformancePackComplianceSummary.StarlingDoveServiceGetAggregateConformancePackComplianceSummary,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetAggregateConformancePackComplianceSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getAggregateConformancePackComplianceSummary({
    xAmzTarget:
      XAmzTargetGetAggregateConformancePackComplianceSummary.StarlingDoveServiceGetAggregateConformancePackComplianceSummary,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAggregateConformancePackComplianceSummary](src/models/xamz-target-get-aggregate-conformance-pack-compliance-summary.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getAggregateConformancePackComplianceSummary(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetAggregateConformancePackComplianceSummaryError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getAggregateConformancePackComplianceSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetAggregateConformancePackComplianceSummaryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAggregateDiscoveredResourceCounts(request: AwsConfig.GetAggregateDiscoveredResourceCountsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetAggregateDiscoveredResourceCountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the resource counts across accounts and regions that are present in your Config aggregator. You can request the resource counts by providing filters and GroupByKey. For example, if the input contains accountID 12345678910 and region us-east-1 in filters, the API returns the count of resources in account ID 12345678910 and region us-east-1. If the input contains ACCOUNT_ID as a GroupByKey, the API returns resource counts for all source accounts that are present in your aggregator.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getAggregateDiscoveredResourceCounts({
    xAmzTarget:
      XAmzTargetGetAggregateDiscoveredResourceCounts.StarlingDoveServiceGetAggregateDiscoveredResourceCounts,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetAggregateDiscoveredResourceCountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getAggregateDiscoveredResourceCounts({
    xAmzTarget:
      XAmzTargetGetAggregateDiscoveredResourceCounts.StarlingDoveServiceGetAggregateDiscoveredResourceCounts,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAggregateDiscoveredResourceCounts](src/models/xamz-target-get-aggregate-discovered-resource-counts.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getAggregateDiscoveredResourceCounts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetAggregateDiscoveredResourceCountsError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getAggregateDiscoveredResourceCounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetAggregateDiscoveredResourceCountsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAggregateResourceConfig(request: AwsConfig.GetAggregateResourceConfigRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetAggregateResourceConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns configuration item that is aggregated for your specific resource in a specific source account and region. The API does not return results for deleted resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getAggregateResourceConfig({
    xAmzTarget: XAmzTargetGetAggregateResourceConfig.StarlingDoveServiceGetAggregateResourceConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetAggregateResourceConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getAggregateResourceConfig({
    xAmzTarget: XAmzTargetGetAggregateResourceConfig.StarlingDoveServiceGetAggregateResourceConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAggregateResourceConfig](src/models/xamz-target-get-aggregate-resource-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getAggregateResourceConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetAggregateResourceConfigError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getAggregateResourceConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetAggregateResourceConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getComplianceDetailsByConfigRule(request: AwsConfig.GetComplianceDetailsByConfigRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetComplianceDetailsByConfigRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the evaluation results for the specified Config rule. The results indicate which Amazon Web Services resources were evaluated by the rule, when each resource was last evaluated, and whether each resource complies with the rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getComplianceDetailsByConfigRule({
    xAmzTarget:
      XAmzTargetGetComplianceDetailsByConfigRule.StarlingDoveServiceGetComplianceDetailsByConfigRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetComplianceDetailsByConfigRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getComplianceDetailsByConfigRule({
    xAmzTarget:
      XAmzTargetGetComplianceDetailsByConfigRule.StarlingDoveServiceGetComplianceDetailsByConfigRule,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetComplianceDetailsByConfigRule](src/models/xamz-target-get-compliance-details-by-config-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getComplianceDetailsByConfigRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetComplianceDetailsByConfigRuleError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getComplianceDetailsByConfigRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetComplianceDetailsByConfigRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getComplianceDetailsByResource(request: AwsConfig.GetComplianceDetailsByResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetComplianceDetailsByResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the evaluation results for the specified Amazon Web Services resource. The results indicate which Config rules were used to evaluate the resource, when each rule was last invoked, and whether the resource complies with each rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getComplianceDetailsByResource({
    xAmzTarget: XAmzTargetGetComplianceDetailsByResource.StarlingDoveServiceGetComplianceDetailsByResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetComplianceDetailsByResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getComplianceDetailsByResource({
    xAmzTarget: XAmzTargetGetComplianceDetailsByResource.StarlingDoveServiceGetComplianceDetailsByResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetComplianceDetailsByResource](src/models/xamz-target-get-compliance-details-by-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getComplianceDetailsByResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetComplianceDetailsByResourceError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getComplianceDetailsByResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetComplianceDetailsByResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getComplianceSummaryByConfigRule(request: AwsConfig.GetComplianceSummaryByConfigRuleRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the number of Config rules that are compliant and noncompliant, up to a maximum of 25 for each.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getComplianceSummaryByConfigRule({
    xAmzTarget:
      XAmzTargetGetComplianceSummaryByConfigRule.StarlingDoveServiceGetComplianceSummaryByConfigRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getComplianceSummaryByConfigRule({
    xAmzTarget:
      XAmzTargetGetComplianceSummaryByConfigRule.StarlingDoveServiceGetComplianceSummaryByConfigRule,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetComplianceSummaryByConfigRule](src/models/xamz-target-get-compliance-summary-by-config-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getComplianceSummaryByConfigRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.awsConfig.getComplianceSummaryByConfigRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getComplianceSummaryByResourceType(request: AwsConfig.GetComplianceSummaryByResourceTypeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetComplianceSummaryByResourceTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the number of resources that are compliant and the number that are noncompliant. You can specify one or more resource types to get these numbers for each resource type. The maximum number returned is 100.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getComplianceSummaryByResourceType({
    xAmzTarget:
      XAmzTargetGetComplianceSummaryByResourceType.StarlingDoveServiceGetComplianceSummaryByResourceType,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetComplianceSummaryByResourceTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getComplianceSummaryByResourceType({
    xAmzTarget:
      XAmzTargetGetComplianceSummaryByResourceType.StarlingDoveServiceGetComplianceSummaryByResourceType,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetComplianceSummaryByResourceType](src/models/xamz-target-get-compliance-summary-by-resource-type.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getComplianceSummaryByResourceType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetComplianceSummaryByResourceTypeError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getComplianceSummaryByResourceType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetComplianceSummaryByResourceTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConformancePackComplianceDetails(request: AwsConfig.GetConformancePackComplianceDetailsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetConformancePackComplianceDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns compliance details of a conformance pack for all Amazon Web Services resources that are monitered by conformance pack.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getConformancePackComplianceDetails({
    xAmzTarget:
      XAmzTargetGetConformancePackComplianceDetails.StarlingDoveServiceGetConformancePackComplianceDetails,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetConformancePackComplianceDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getConformancePackComplianceDetails({
    xAmzTarget:
      XAmzTargetGetConformancePackComplianceDetails.StarlingDoveServiceGetConformancePackComplianceDetails,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetConformancePackComplianceDetails](src/models/xamz-target-get-conformance-pack-compliance-details.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getConformancePackComplianceDetails(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetConformancePackComplianceDetailsError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getConformancePackComplianceDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetConformancePackComplianceDetailsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConformancePackComplianceSummary(request: AwsConfig.GetConformancePackComplianceSummaryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetConformancePackComplianceSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns compliance details for the conformance pack based on the cumulative compliance results of all the rules in that conformance pack.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getConformancePackComplianceSummary({
    xAmzTarget:
      XAmzTargetGetConformancePackComplianceSummary.StarlingDoveServiceGetConformancePackComplianceSummary,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetConformancePackComplianceSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getConformancePackComplianceSummary({
    xAmzTarget:
      XAmzTargetGetConformancePackComplianceSummary.StarlingDoveServiceGetConformancePackComplianceSummary,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetConformancePackComplianceSummary](src/models/xamz-target-get-conformance-pack-compliance-summary.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getConformancePackComplianceSummary(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetConformancePackComplianceSummaryError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getConformancePackComplianceSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetConformancePackComplianceSummaryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCustomRulePolicy(request: AwsConfig.GetCustomRulePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetCustomRulePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the policy definition containing the logic for your Config Custom Policy rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getCustomRulePolicy({
    xAmzTarget: XAmzTargetGetCustomRulePolicy.StarlingDoveServiceGetCustomRulePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetCustomRulePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getCustomRulePolicy({ xAmzTarget: XAmzTargetGetCustomRulePolicy.StarlingDoveServiceGetCustomRulePolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCustomRulePolicy](src/models/xamz-target-get-custom-rule-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getCustomRulePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetCustomRulePolicyError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getCustomRulePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetCustomRulePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDiscoveredResourceCounts(request: AwsConfig.GetDiscoveredResourceCountsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetDiscoveredResourceCountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the resource types, the number of each resource type, and the total number of resources that Config is recording in this region for your Amazon Web Services account. Example Config is recording three resource types in the US East (Ohio) Region for your account: 25 EC2 instances, 20 IAM users, and 15 S3 buckets. You make a call to the GetDiscoveredResourceCounts action and specify that you want all resource types. Config returns the following: The resource types (EC2 instances, IAM users, and S3 buckets). The number of each resource type (25, 20, and 15). The total number of all resources (60). The response is paginated. By default, Config lists 100 ResourceCount objects on each page. You can customize this number with the limit parameter. The response includes a nextToken string. To get the next page of results, run the request again and specify the string for the nextToken parameter. If you make a call to the GetDiscoveredResourceCounts action, you might not immediately receive resource counts in the following situations: You are a new Config customer. You just enabled resource recording. It might take a few minutes for Config to record and count your resources. Wait a few

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getDiscoveredResourceCounts({
    xAmzTarget: XAmzTargetGetDiscoveredResourceCounts.StarlingDoveServiceGetDiscoveredResourceCounts,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetDiscoveredResourceCountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getDiscoveredResourceCounts({
    xAmzTarget: XAmzTargetGetDiscoveredResourceCounts.StarlingDoveServiceGetDiscoveredResourceCounts,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDiscoveredResourceCounts](src/models/xamz-target-get-discovered-resource-counts.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getDiscoveredResourceCounts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetDiscoveredResourceCountsError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getDiscoveredResourceCounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetDiscoveredResourceCountsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOrganizationConfigRuleDetailedStatus(request: AwsConfig.GetOrganizationConfigRuleDetailedStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetOrganizationConfigRuleDetailedStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns detailed status for each member account within an organization for a given organization Config rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getOrganizationConfigRuleDetailedStatus({
    xAmzTarget:
      XAmzTargetGetOrganizationConfigRuleDetailedStatus.StarlingDoveServiceGetOrganizationConfigRuleDetailedStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetOrganizationConfigRuleDetailedStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getOrganizationConfigRuleDetailedStatus({
    xAmzTarget:
      XAmzTargetGetOrganizationConfigRuleDetailedStatus.StarlingDoveServiceGetOrganizationConfigRuleDetailedStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetOrganizationConfigRuleDetailedStatus](src/models/xamz-target-get-organization-config-rule-detailed-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getOrganizationConfigRuleDetailedStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetOrganizationConfigRuleDetailedStatusError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getOrganizationConfigRuleDetailedStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetOrganizationConfigRuleDetailedStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOrganizationConformancePackDetailedStatus(request: AwsConfig.GetOrganizationConformancePackDetailedStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetOrganizationConformancePackDetailedStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns detailed status for each member account within an organization for a given organization conformance pack.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getOrganizationConformancePackDetailedStatus({
    xAmzTarget:
      XAmzTargetGetOrganizationConformancePackDetailedStatus.StarlingDoveServiceGetOrganizationConformancePackDetailedStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetOrganizationConformancePackDetailedStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getOrganizationConformancePackDetailedStatus({
    xAmzTarget:
      XAmzTargetGetOrganizationConformancePackDetailedStatus.StarlingDoveServiceGetOrganizationConformancePackDetailedStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetOrganizationConformancePackDetailedStatus](src/models/xamz-target-get-organization-conformance-pack-detailed-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getOrganizationConformancePackDetailedStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetOrganizationConformancePackDetailedStatusError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getOrganizationConformancePackDetailedStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetOrganizationConformancePackDetailedStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOrganizationCustomRulePolicy(request: AwsConfig.GetOrganizationCustomRulePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetOrganizationCustomRulePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the policy definition containing the logic for your organization Config Custom Policy rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getOrganizationCustomRulePolicy({
    xAmzTarget: XAmzTargetGetOrganizationCustomRulePolicy.StarlingDoveServiceGetOrganizationCustomRulePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetOrganizationCustomRulePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getOrganizationCustomRulePolicy({
    xAmzTarget: XAmzTargetGetOrganizationCustomRulePolicy.StarlingDoveServiceGetOrganizationCustomRulePolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetOrganizationCustomRulePolicy](src/models/xamz-target-get-organization-custom-rule-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getOrganizationCustomRulePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetOrganizationCustomRulePolicyError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getOrganizationCustomRulePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetOrganizationCustomRulePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourceConfigHistory(request: AwsConfig.GetResourceConfigHistoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetResourceConfigHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

For accurate reporting on the compliance status, you must record the AWS::Config::ResourceCompliance resource type. For more information, see Recording Amazon Web Services Resources in the Config Resources Developer Guide. Returns a list of configurations items (CIs) for the specified resource. Contents The list contains details about each state of the resource during the specified time interval. If you specified a retention period to retain your CIs between a minimum of 30 days and a maximum of 7 years (2557 days), Config returns the CIs for the specified retention period. Pagination The response is paginated. By default, Config returns a limit of 10 configuration items per page. You can customize this number with the limit parameter. The response includes a nextToken string. To get the next page of results, run the request again and specify the string for the nextToken parameter. Each call to the API is limited to span a duration of seven days. It is likely that the number of records returned is smaller than the specified limit. In such cases, you can make another call, using the nextToken.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getResourceConfigHistory({
    xAmzTarget: XAmzTargetGetResourceConfigHistory.StarlingDoveServiceGetResourceConfigHistory,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetResourceConfigHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getResourceConfigHistory({
    xAmzTarget: XAmzTargetGetResourceConfigHistory.StarlingDoveServiceGetResourceConfigHistory,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetResourceConfigHistory](src/models/xamz-target-get-resource-config-history.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getResourceConfigHistory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetResourceConfigHistoryError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getResourceConfigHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetResourceConfigHistoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourceEvaluationSummary(request: AwsConfig.GetResourceEvaluationSummaryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetResourceEvaluationSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a summary of resource evaluation for the specified resource evaluation ID from the proactive rules that were run. The results indicate which evaluation context was used to evaluate the rules, which resource details were evaluated, the evaluation mode that was run, and whether the resource details comply with the configuration of the proactive rules. To see additional information about the evaluation result, such as which rule flagged a resource as NON_COMPLIANT, use the GetComplianceDetailsByResource API. For more information, see the Examples section.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getResourceEvaluationSummary({
    xAmzTarget: XAmzTargetGetResourceEvaluationSummary.StarlingDoveServiceGetResourceEvaluationSummary,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetResourceEvaluationSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getResourceEvaluationSummary({
    xAmzTarget: XAmzTargetGetResourceEvaluationSummary.StarlingDoveServiceGetResourceEvaluationSummary,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetResourceEvaluationSummary](src/models/xamz-target-get-resource-evaluation-summary.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getResourceEvaluationSummary(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetResourceEvaluationSummaryError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getResourceEvaluationSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetResourceEvaluationSummaryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStoredQuery(request: AwsConfig.GetStoredQueryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.GetStoredQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details of a specific stored query.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.getStoredQuery({
    xAmzTarget: XAmzTargetGetStoredQuery.StarlingDoveServiceGetStoredQuery,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.GetStoredQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .getStoredQuery({ xAmzTarget: XAmzTargetGetStoredQuery.StarlingDoveServiceGetStoredQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetStoredQuery](src/models/xamz-target-get-stored-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.getStoredQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.GetStoredQueryError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.getStoredQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.GetStoredQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAggregateDiscoveredResources(request: AwsConfig.ListAggregateDiscoveredResourcesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.ListAggregateDiscoveredResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts a resource type and returns a list of resource identifiers that are aggregated for a specific resource type across accounts and regions. A resource identifier includes the resource type, ID, (if available) the custom resource name, source account, and source region. You can narrow the results to include only resources that have specific resource IDs, or a resource name, or source account ID, or source region. For example, if the input consists of accountID 12345678910 and the region is us-east-1 for resource type AWS::EC2::Instance then the API returns all the EC2 instance identifiers of accountID 12345678910 and region us-east-1.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.listAggregateDiscoveredResources({
    xAmzTarget:
      XAmzTargetListAggregateDiscoveredResources.StarlingDoveServiceListAggregateDiscoveredResources,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.ListAggregateDiscoveredResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .listAggregateDiscoveredResources({
    xAmzTarget:
      XAmzTargetListAggregateDiscoveredResources.StarlingDoveServiceListAggregateDiscoveredResources,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAggregateDiscoveredResources](src/models/xamz-target-list-aggregate-discovered-resources.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.listAggregateDiscoveredResources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.ListAggregateDiscoveredResourcesError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.listAggregateDiscoveredResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.ListAggregateDiscoveredResourcesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConformancePackComplianceScores(request: AwsConfig.ListConformancePackComplianceScoresRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.ListConformancePackComplianceScoresError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of conformance pack compliance scores. A compliance score is the percentage of the number of compliant rule-resource combinations in a conformance pack compared to the number of total possible rule-resource combinations in the conformance pack. This metric provides you with a high-level view of the compliance state of your conformance packs. You can use it to identify, investigate, and understand the level of compliance in your conformance packs. Conformance packs with no evaluation results will have a compliance score of INSUFFICIENT_DATA.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.listConformancePackComplianceScores({
    xAmzTarget:
      XAmzTargetListConformancePackComplianceScores.StarlingDoveServiceListConformancePackComplianceScores,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.ListConformancePackComplianceScoresError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .listConformancePackComplianceScores({
    xAmzTarget:
      XAmzTargetListConformancePackComplianceScores.StarlingDoveServiceListConformancePackComplianceScores,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListConformancePackComplianceScores](src/models/xamz-target-list-conformance-pack-compliance-scores.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.listConformancePackComplianceScores(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.ListConformancePackComplianceScoresError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.listConformancePackComplianceScores(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.ListConformancePackComplianceScoresError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDiscoveredResources(request: AwsConfig.ListDiscoveredResourcesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.ListDiscoveredResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of resource resource identifiers for the specified resource types for the resources of that type. A resource identifier includes the resource type, ID, and (if available) the custom resource name. The results consist of resources that Config has discovered, including those that Config is not currently recording. You can narrow the results to include only resources that have specific resource IDs or a resource name. You can specify either resource IDs or a resource name, but not both, in the same request. CloudFormation stack recording behavior in Config When a CloudFormation stack fails to create (for example, it enters the ROLLBACK_FAILED state), Config does not record a configuration item (CI) for that stack. Configuration items are only recorded for stacks that reach the following states: CREATE_COMPLETE UPDATE_COMPLETE UPDATE_ROLLBACK_COMPLETE UPDATE_ROLLBACK_FAILED DELETE_FAILED DELETE_COMPLETE Because no CI is created for a failed stack creation, you won't see configuration history for that stack in Config, even after the stack is deleted. This helps make sure that Config only tracks resources that were successfully provisioned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.listDiscoveredResources({
    xAmzTarget: XAmzTargetListDiscoveredResources.StarlingDoveServiceListDiscoveredResources,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.ListDiscoveredResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .listDiscoveredResources({
    xAmzTarget: XAmzTargetListDiscoveredResources.StarlingDoveServiceListDiscoveredResources,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListDiscoveredResources](src/models/xamz-target-list-discovered-resources.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.listDiscoveredResources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.ListDiscoveredResourcesError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.listDiscoveredResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.ListDiscoveredResourcesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listResourceEvaluations(request: AwsConfig.ListResourceEvaluationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.ListResourceEvaluationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of proactive resource evaluations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.listResourceEvaluations({
    xAmzTarget: XAmzTargetListResourceEvaluations.StarlingDoveServiceListResourceEvaluations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.ListResourceEvaluationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .listResourceEvaluations({
    xAmzTarget: XAmzTargetListResourceEvaluations.StarlingDoveServiceListResourceEvaluations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListResourceEvaluations](src/models/xamz-target-list-resource-evaluations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.listResourceEvaluations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.ListResourceEvaluationsError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.listResourceEvaluations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.ListResourceEvaluationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStoredQueries(request: AwsConfig.ListStoredQueriesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.ListStoredQueriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the stored queries for a single Amazon Web Services account and a single Amazon Web Services Region. The default is 100.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.listStoredQueries({
    xAmzTarget: XAmzTargetListStoredQueries.StarlingDoveServiceListStoredQueries,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.ListStoredQueriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .listStoredQueries({ xAmzTarget: XAmzTargetListStoredQueries.StarlingDoveServiceListStoredQueries })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListStoredQueries](src/models/xamz-target-list-stored-queries.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.listStoredQueries(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.ListStoredQueriesError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.listStoredQueries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.ListStoredQueriesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: AwsConfig.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the tags for Config resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.StarlingDoveServiceListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .listTagsForResource({ xAmzTarget: XAmzTargetListTagsForResource.StarlingDoveServiceListTagsForResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.ListTagsForResourceError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAggregationAuthorization(request: AwsConfig.PutAggregationAuthorizationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.PutAggregationAuthorizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Authorizes the aggregator account and region to collect data from the source account and region. Tags are added at creation and cannot be updated with this operation PutAggregationAuthorization is an idempotent API. Subsequent requests won’t create a duplicate resource if one was already created. If a following request has different tags values, Config will ignore these differences and treat it as an idempotent request of the previous. In this case, tags will not be updated, even if they are different. Use TagResource and UntagResource to update tags after creation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.putAggregationAuthorization({
    xAmzTarget: XAmzTargetPutAggregationAuthorization.StarlingDoveServicePutAggregationAuthorization,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.PutAggregationAuthorizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .putAggregationAuthorization({
    xAmzTarget: XAmzTargetPutAggregationAuthorization.StarlingDoveServicePutAggregationAuthorization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutAggregationAuthorization](src/models/xamz-target-put-aggregation-authorization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.putAggregationAuthorization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.PutAggregationAuthorizationError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.putAggregationAuthorization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.PutAggregationAuthorizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putConfigRule(request: AwsConfig.PutConfigRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.PutConfigRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates an Config rule to evaluate if your Amazon Web Services resources comply with your desired configurations. For information on how many Config rules you can have per account, see Service Limits in the Config Developer Guide. There are two types of rules: Config Managed Rules and Config Custom Rules. You can use PutConfigRule to create both Config Managed Rules and Config Custom Rules. Config Managed Rules are predefined, customizable rules created by Config. For a list of managed rules, see List of Config Managed Rules. If you are adding an Config managed rule, you must specify the rule's identifier for the SourceIdentifier key. Config Custom Rules are rules that you create from scratch. There are two ways to create Config custom rules: with Lambda functions ( Lambda Developer Guide) and with Guard (Guard GitHub Repository), a policy-as-code language. Config custom rules created with Lambda are called Config Custom Lambda Rules and Config custom rules created with Guard are called Config Custom Policy Rules. If you are adding a new Config Custom Lambda rule, you first need to create an Lambda function that the rule invokes to evaluate your resources. When you use PutC

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.putConfigRule({
    xAmzTarget: XAmzTargetPutConfigRule.StarlingDoveServicePutConfigRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.PutConfigRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .putConfigRule({ xAmzTarget: XAmzTargetPutConfigRule.StarlingDoveServicePutConfigRule })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutConfigRule](src/models/xamz-target-put-config-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.putConfigRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.PutConfigRuleError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.putConfigRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.PutConfigRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putConfigurationAggregator(request: AwsConfig.PutConfigurationAggregatorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.PutConfigurationAggregatorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates and updates the configuration aggregator with the selected source accounts and regions. The source account can be individual account(s) or an organization. accountIds that are passed will be replaced with existing accounts. If you want to add additional accounts into the aggregator, call DescribeConfigurationAggregators to get the previous accounts and then append new ones. Config should be enabled in source accounts and regions you want to aggregate. If your source type is an organization, you must be signed in to the management account or a registered delegated administrator and all the features must be enabled in your organization. If the caller is a management account, Config calls EnableAwsServiceAccess API to enable integration between Config and Organizations. If the caller is a registered delegated administrator, Config calls ListDelegatedAdministrators API to verify whether the caller is a valid delegated administrator. To register a delegated administrator, see Register a Delegated Administrator in the Config developer guide. Tags are added at creation and cannot be updated with this operation PutConfigurationAggregator is an idempotent API. Subsequent requests wo

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.putConfigurationAggregator({
    xAmzTarget: XAmzTargetPutConfigurationAggregator.StarlingDoveServicePutConfigurationAggregator,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.PutConfigurationAggregatorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .putConfigurationAggregator({
    xAmzTarget: XAmzTargetPutConfigurationAggregator.StarlingDoveServicePutConfigurationAggregator,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutConfigurationAggregator](src/models/xamz-target-put-configuration-aggregator.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.putConfigurationAggregator(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.PutConfigurationAggregatorError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.putConfigurationAggregator(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.PutConfigurationAggregatorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putConfigurationRecorder(request: AwsConfig.PutConfigurationRecorderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.PutConfigurationRecorderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates the customer managed configuration recorder. You can use this operation to create a new customer managed configuration recorder or to update the roleARN and the recordingGroup for an existing customer managed configuration recorder. To start the customer managed configuration recorder and begin recording configuration changes for the resource types you specify, use the StartConfigurationRecorder operation. For more information, see Working with the Configuration Recorder in the Config Developer Guide. One customer managed configuration recorder per account per Region You can create only one customer managed configuration recorder for each account for each Amazon Web Services Region. Default is to record all supported resource types, excluding the global IAM resource types If you have not specified values for the recordingGroup field, the default for the customer managed configuration recorder is to record all supported resource types, excluding the global IAM resource types: AWS::IAM::Group, AWS::IAM::Policy, AWS::IAM::Role, and AWS::IAM::User. Tags are added at creation and cannot be updated PutConfigurationRecorder is an idempotent API. Subsequent requests won’

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.putConfigurationRecorder({
    xAmzTarget: XAmzTargetPutConfigurationRecorder.StarlingDoveServicePutConfigurationRecorder,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.PutConfigurationRecorderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .putConfigurationRecorder({
    xAmzTarget: XAmzTargetPutConfigurationRecorder.StarlingDoveServicePutConfigurationRecorder,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutConfigurationRecorder](src/models/xamz-target-put-configuration-recorder.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.putConfigurationRecorder(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.PutConfigurationRecorderError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.putConfigurationRecorder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.PutConfigurationRecorderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putConformancePack(request: AwsConfig.PutConformancePackRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.PutConformancePackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a conformance pack. A conformance pack is a collection of Config rules that can be easily deployed in an account and a region and across an organization. For information on how many conformance packs you can have per account, see Service Limits in the Config Developer Guide. When you use PutConformancePack to deploy conformance packs in your account, the operation can create Config rules and remediation actions without requiring config:PutConfigRule or config:PutRemediationConfigurations permissions in your account IAM policies. This API uses the AWSServiceRoleForConfigConforms service-linked role in your account to create conformance pack resources. This service-linked role includes the permissions to create Config rules and remediation configurations, even if your account IAM policies explicitly deny these actions. This API creates a service-linked role AWSServiceRoleForConfigConforms in your account. The service-linked role is created only when the role does not exist in your account. You must specify only one of the follow parameters: TemplateS3Uri, TemplateBody or TemplateSSMDocumentDetails. Tags are added at creation and cannot be updated with this operatio

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.putConformancePack({
    xAmzTarget: XAmzTargetPutConformancePack.StarlingDoveServicePutConformancePack,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.PutConformancePackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .putConformancePack({ xAmzTarget: XAmzTargetPutConformancePack.StarlingDoveServicePutConformancePack })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutConformancePack](src/models/xamz-target-put-conformance-pack.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.putConformancePack(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.PutConformancePackError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.putConformancePack(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.PutConformancePackError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putDeliveryChannel(request: AwsConfig.PutDeliveryChannelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.PutDeliveryChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a delivery channel to deliver configuration information and other compliance information. You can use this operation to create a new delivery channel or to update the Amazon S3 bucket and the Amazon SNS topic of an existing delivery channel. For more information, see Working with the Delivery Channel in the Config Developer Guide. One delivery channel per account per Region You can have only one delivery channel for each account for each Amazon Web Services Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.putDeliveryChannel({
    xAmzTarget: XAmzTargetPutDeliveryChannel.StarlingDoveServicePutDeliveryChannel,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.PutDeliveryChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .putDeliveryChannel({ xAmzTarget: XAmzTargetPutDeliveryChannel.StarlingDoveServicePutDeliveryChannel })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutDeliveryChannel](src/models/xamz-target-put-delivery-channel.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.putDeliveryChannel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.PutDeliveryChannelError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.putDeliveryChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.PutDeliveryChannelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putEvaluations(request: AwsConfig.PutEvaluationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.PutEvaluationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Used by an Lambda function to deliver evaluation results to Config. This operation is required in every Lambda function that is invoked by an Config rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.putEvaluations({
    xAmzTarget: XAmzTargetPutEvaluations.StarlingDoveServicePutEvaluations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.PutEvaluationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .putEvaluations({ xAmzTarget: XAmzTargetPutEvaluations.StarlingDoveServicePutEvaluations })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutEvaluations](src/models/xamz-target-put-evaluations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.putEvaluations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.PutEvaluationsError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.putEvaluations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.PutEvaluationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putExternalEvaluation(request: AwsConfig.PutExternalEvaluationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.PutExternalEvaluationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add or updates the evaluations for process checks. This API checks if the rule is a process check when the name of the Config rule is provided.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.putExternalEvaluation({
    xAmzTarget: XAmzTargetPutExternalEvaluation.StarlingDoveServicePutExternalEvaluation,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.PutExternalEvaluationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .putExternalEvaluation({
    xAmzTarget: XAmzTargetPutExternalEvaluation.StarlingDoveServicePutExternalEvaluation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutExternalEvaluation](src/models/xamz-target-put-external-evaluation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.putExternalEvaluation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.PutExternalEvaluationError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.putExternalEvaluation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.PutExternalEvaluationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putOrganizationConfigRule(request: AwsConfig.PutOrganizationConfigRuleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.PutOrganizationConfigRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates an Config rule for your entire organization to evaluate if your Amazon Web Services resources comply with your desired configurations. For information on how many organization Config rules you can have per account, see Service Limits in the Config Developer Guide. Only a management account and a delegated administrator can create or update an organization Config rule. When calling this API with a delegated administrator, you must ensure Organizations ListDelegatedAdministrator permissions are added. An organization can have up to 3 delegated administrators. This API enables organization service access through the EnableAWSServiceAccess action and creates a service-linked role AWSServiceRoleForConfigMultiAccountSetup in the management or delegated administrator account of your organization. The service-linked role is created only when the role does not exist in the caller account. Config verifies the existence of role with GetRole action. To use this API with delegated administrator, register a delegated administrator by calling Amazon Web Services Organization register-delegated-administrator for config-multiaccountsetup.amazonaws.com. There are two types of rules: 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.putOrganizationConfigRule({
    xAmzTarget: XAmzTargetPutOrganizationConfigRule.StarlingDoveServicePutOrganizationConfigRule,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.PutOrganizationConfigRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .putOrganizationConfigRule({
    xAmzTarget: XAmzTargetPutOrganizationConfigRule.StarlingDoveServicePutOrganizationConfigRule,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutOrganizationConfigRule](src/models/xamz-target-put-organization-config-rule.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.putOrganizationConfigRule(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.PutOrganizationConfigRuleError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.putOrganizationConfigRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.PutOrganizationConfigRuleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putOrganizationConformancePack(request: AwsConfig.PutOrganizationConformancePackRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.PutOrganizationConformancePackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deploys conformance packs across member accounts in an Amazon Web Services Organization. For information on how many organization conformance packs and how many Config rules you can have per account, see Service Limits in the Config Developer Guide. Only a management account and a delegated administrator can call this API. When calling this API with a delegated administrator, you must ensure Organizations ListDelegatedAdministrator permissions are added. An organization can have up to 3 delegated administrators. When you use PutOrganizationConformancePack to deploy conformance packs across member accounts, the operation can create Config rules and remediation actions without requiring config:PutConfigRule or config:PutRemediationConfigurations permissions in member account IAM policies. This API uses the AWSServiceRoleForConfigConforms service-linked role in each member account to create conformance pack resources. This service-linked role includes the permissions to create Config rules and remediation configurations, even if member account IAM policies explicitly deny these actions. This API enables organization service access for config-multiaccountsetup.amazonaws.com through the

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.putOrganizationConformancePack({
    xAmzTarget: XAmzTargetPutOrganizationConformancePack.StarlingDoveServicePutOrganizationConformancePack,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.PutOrganizationConformancePackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .putOrganizationConformancePack({
    xAmzTarget: XAmzTargetPutOrganizationConformancePack.StarlingDoveServicePutOrganizationConformancePack,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutOrganizationConformancePack](src/models/xamz-target-put-organization-conformance-pack.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.putOrganizationConformancePack(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.PutOrganizationConformancePackError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.putOrganizationConformancePack(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.PutOrganizationConformancePackError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRemediationConfigurations(request: AwsConfig.PutRemediationConfigurationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.PutRemediationConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates the remediation configuration with a specific Config rule with the selected target or action. The API creates the RemediationConfiguration object for the Config rule. The Config rule must already exist for you to add a remediation configuration. The target (SSM document) must exist and have permissions to use the target. Be aware of backward incompatible changes If you make backward incompatible changes to the SSM document, you must call this again to ensure the remediations can run. This API does not support adding remediation configurations for service-linked Config Rules such as Organization Config rules, the rules deployed by conformance packs, and rules deployed by Amazon Web Services Security Hub. Required fields For manual remediation configuration, you need to provide a value for automationAssumeRole or use a value in the assumeRolefield to remediate your resources. The SSM automation document can use either as long as it maps to a valid parameter. However, for automatic remediation configuration, the only valid assumeRole field value is AutomationAssumeRole and you need to provide a value for AutomationAssumeRole to remediate your resources. Auto remediatio

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.putRemediationConfigurations({
    xAmzTarget: XAmzTargetPutRemediationConfigurations.StarlingDoveServicePutRemediationConfigurations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.PutRemediationConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .putRemediationConfigurations({
    xAmzTarget: XAmzTargetPutRemediationConfigurations.StarlingDoveServicePutRemediationConfigurations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutRemediationConfigurations](src/models/xamz-target-put-remediation-configurations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.putRemediationConfigurations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.PutRemediationConfigurationsError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.putRemediationConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.PutRemediationConfigurationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRemediationExceptions(request: AwsConfig.PutRemediationExceptionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.PutRemediationExceptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A remediation exception is when a specified resource is no longer considered for auto-remediation. This API adds a new exception or updates an existing exception for a specified resource with a specified Config rule. Exceptions block auto remediation Config generates a remediation exception when a problem occurs running a remediation action for a specified resource. Remediation exceptions blocks auto-remediation until the exception is cleared. Manual remediation is recommended when placing an exception When placing an exception on an Amazon Web Services resource, it is recommended that remediation is set as manual remediation until the given Config rule for the specified resource evaluates the resource as NON_COMPLIANT. Once the resource has been evaluated as NON_COMPLIANT, you can add remediation exceptions and change the remediation type back from Manual to Auto if you want to use auto-remediation. Otherwise, using auto-remediation before a NON_COMPLIANT evaluation result can delete resources before the exception is applied. Exceptions can only be performed on non-compliant resources Placing an exception can only be performed on resources that are NON_COMPLIANT. If you use this A

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.putRemediationExceptions({
    xAmzTarget: XAmzTargetPutRemediationExceptions.StarlingDoveServicePutRemediationExceptions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.PutRemediationExceptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .putRemediationExceptions({
    xAmzTarget: XAmzTargetPutRemediationExceptions.StarlingDoveServicePutRemediationExceptions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutRemediationExceptions](src/models/xamz-target-put-remediation-exceptions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.putRemediationExceptions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.PutRemediationExceptionsError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.putRemediationExceptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.PutRemediationExceptionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putResourceConfig(request: AwsConfig.PutResourceConfigRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.PutResourceConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Records the configuration state for the resource provided in the request. The configuration state of a resource is represented in Config as Configuration Items. Once this API records the configuration item, you can retrieve the list of configuration items for the custom resource type using existing Config APIs. The custom resource type must be registered with CloudFormation. This API accepts the configuration item registered with CloudFormation. When you call this API, Config only stores configuration state of the resource provided in the request. This API does not change or remediate the configuration of the resource. Write-only schema properites are not recorded as part of the published configuration item.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.putResourceConfig({
    xAmzTarget: XAmzTargetPutResourceConfig.StarlingDoveServicePutResourceConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.PutResourceConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .putResourceConfig({ xAmzTarget: XAmzTargetPutResourceConfig.StarlingDoveServicePutResourceConfig })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutResourceConfig](src/models/xamz-target-put-resource-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.putResourceConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.PutResourceConfigError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.putResourceConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.PutResourceConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRetentionConfiguration(request: AwsConfig.PutRetentionConfigurationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.PutRetentionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates and updates the retention configuration with details about retention period (number of days) that Config stores your historical information. The API creates the RetentionConfiguration object and names the object as default. When you have a RetentionConfiguration object named default, calling the API modifies the default object. Currently, Config supports only one retention configuration per region in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.putRetentionConfiguration({
    xAmzTarget: XAmzTargetPutRetentionConfiguration.StarlingDoveServicePutRetentionConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.PutRetentionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .putRetentionConfiguration({
    xAmzTarget: XAmzTargetPutRetentionConfiguration.StarlingDoveServicePutRetentionConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutRetentionConfiguration](src/models/xamz-target-put-retention-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.putRetentionConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.PutRetentionConfigurationError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.putRetentionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.PutRetentionConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putStoredQuery(request: AwsConfig.PutStoredQueryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.PutStoredQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Saves a new query or updates an existing saved query. The QueryName must be unique for a single Amazon Web Services account and a single Amazon Web Services Region. You can create upto 300 queries in a single Amazon Web Services account and a single Amazon Web Services Region. Tags are added at creation and cannot be updated PutStoredQuery is an idempotent API. Subsequent requests won’t create a duplicate resource if one was already created. If a following request has different tags values, Config will ignore these differences and treat it as an idempotent request of the previous. In this case, tags will not be updated, even if they are different.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.putStoredQuery({
    xAmzTarget: XAmzTargetPutStoredQuery.StarlingDoveServicePutStoredQuery,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.PutStoredQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .putStoredQuery({ xAmzTarget: XAmzTargetPutStoredQuery.StarlingDoveServicePutStoredQuery })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutStoredQuery](src/models/xamz-target-put-stored-query.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.putStoredQuery(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.PutStoredQueryError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.putStoredQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.PutStoredQueryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>selectAggregateResourceConfig(request: AwsConfig.SelectAggregateResourceConfigRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.SelectAggregateResourceConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts a structured query language (SQL) SELECT command and an aggregator to query configuration state of Amazon Web Services resources across multiple accounts and regions, performs the corresponding search, and returns resource configurations matching the properties. For more information about query components, see the Query Components section in the Config Developer Guide. If you run an aggregation query (i.e., using GROUP BY or using aggregate functions such as COUNT; e.g., SELECT resourceId, COUNT(*) WHERE resourceType = 'AWS::IAM::Role' GROUP BY resourceId) and do not specify the MaxResults or the Limit query parameters, the default page size is set to 500. If you run a non-aggregation query (i.e., not using GROUP BY or aggregate function; e.g., SELECT * WHERE resourceType = 'AWS::IAM::Role') and do not specify the MaxResults or the Limit query parameters, the default page size is set to 25.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.selectAggregateResourceConfig({
    xAmzTarget: XAmzTargetSelectAggregateResourceConfig.StarlingDoveServiceSelectAggregateResourceConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.SelectAggregateResourceConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .selectAggregateResourceConfig({
    xAmzTarget: XAmzTargetSelectAggregateResourceConfig.StarlingDoveServiceSelectAggregateResourceConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSelectAggregateResourceConfig](src/models/xamz-target-select-aggregate-resource-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.selectAggregateResourceConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.SelectAggregateResourceConfigError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.selectAggregateResourceConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.SelectAggregateResourceConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>selectResourceConfig(request: AwsConfig.SelectResourceConfigRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.SelectResourceConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts a structured query language (SQL) SELECT command, performs the corresponding search, and returns resource configurations matching the properties. For more information about query components, see the Query Components section in the Config Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.selectResourceConfig({
    xAmzTarget: XAmzTargetSelectResourceConfig.StarlingDoveServiceSelectResourceConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.SelectResourceConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .selectResourceConfig({
    xAmzTarget: XAmzTargetSelectResourceConfig.StarlingDoveServiceSelectResourceConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSelectResourceConfig](src/models/xamz-target-select-resource-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.selectResourceConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.SelectResourceConfigError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.selectResourceConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.SelectResourceConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startConfigRulesEvaluation(request: AwsConfig.StartConfigRulesEvaluationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.StartConfigRulesEvaluationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Runs an on-demand evaluation for the specified Config rules against the last known configuration state of the resources. Use StartConfigRulesEvaluation when you want to test that a rule you updated is working as expected. StartConfigRulesEvaluation does not re-record the latest configuration state for your resources. It re-runs an evaluation against the last known state of your resources. You can specify up to 25 Config rules per request. An existing StartConfigRulesEvaluation call for the specified rules must complete before you can call the API again. If you chose to have Config stream to an Amazon SNS topic, you will receive a ConfigRuleEvaluationStarted notification when the evaluation starts. You don't need to call the StartConfigRulesEvaluation API to run an evaluation for a new rule. When you create a rule, Config evaluates your resources against the rule automatically. The StartConfigRulesEvaluation API is useful if you want to run on-demand evaluations, such as the following example: You have a custom rule that evaluates your IAM resources every 24 hours. You update your Lambda function to add additional conditions to your rule. Instead of waiting for the next periodic eva

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.startConfigRulesEvaluation({
    xAmzTarget: XAmzTargetStartConfigRulesEvaluation.StarlingDoveServiceStartConfigRulesEvaluation,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.StartConfigRulesEvaluationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .startConfigRulesEvaluation({
    xAmzTarget: XAmzTargetStartConfigRulesEvaluation.StarlingDoveServiceStartConfigRulesEvaluation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartConfigRulesEvaluation](src/models/xamz-target-start-config-rules-evaluation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.startConfigRulesEvaluation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.StartConfigRulesEvaluationError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.startConfigRulesEvaluation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.StartConfigRulesEvaluationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startConfigurationRecorder(request: AwsConfig.StartConfigurationRecorderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.StartConfigurationRecorderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the customer managed configuration recorder. The customer managed configuration recorder will begin recording configuration changes for the resource types you specify. You must have created a delivery channel to successfully start the customer managed configuration recorder. You can use the PutDeliveryChannel operation to create a delivery channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.startConfigurationRecorder({
    xAmzTarget: XAmzTargetStartConfigurationRecorder.StarlingDoveServiceStartConfigurationRecorder,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.StartConfigurationRecorderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .startConfigurationRecorder({
    xAmzTarget: XAmzTargetStartConfigurationRecorder.StarlingDoveServiceStartConfigurationRecorder,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartConfigurationRecorder](src/models/xamz-target-start-configuration-recorder.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.startConfigurationRecorder(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.StartConfigurationRecorderError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.startConfigurationRecorder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.StartConfigurationRecorderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startRemediationExecution(request: AwsConfig.StartRemediationExecutionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.StartRemediationExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Runs an on-demand remediation for the specified Config rules against the last known remediation configuration. It runs an execution against the current state of your resources. Remediation execution is asynchronous. You can specify up to 100 resource keys per request. An existing StartRemediationExecution call for the specified resource keys must complete before you can call the API again.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.startRemediationExecution({
    xAmzTarget: XAmzTargetStartRemediationExecution.StarlingDoveServiceStartRemediationExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.StartRemediationExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .startRemediationExecution({
    xAmzTarget: XAmzTargetStartRemediationExecution.StarlingDoveServiceStartRemediationExecution,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartRemediationExecution](src/models/xamz-target-start-remediation-execution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.startRemediationExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.StartRemediationExecutionError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.startRemediationExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.StartRemediationExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startResourceEvaluation(request: AwsConfig.StartResourceEvaluationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.StartResourceEvaluationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Runs an on-demand evaluation for the specified resource to determine whether the resource details will comply with configured Config rules. You can also use it for evaluation purposes. Config recommends using an evaluation context. It runs an execution against the resource details with all of the Config rules in your account that match with the specified proactive mode and resource type. Ensure you have the cloudformation:DescribeType role setup to validate the resource type schema. You can find the Resource type schema in "Amazon Web Services public extensions" within the CloudFormation registry or with the following CLI commmand: aws cloudformation describe-type --type-name "AWS::S3::Bucket" --type RESOURCE. For more information, see Managing extensions through the CloudFormation registry and Amazon Web Services resource and property types reference in the CloudFormation User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.startResourceEvaluation({
    xAmzTarget: XAmzTargetStartResourceEvaluation.StarlingDoveServiceStartResourceEvaluation,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.StartResourceEvaluationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .startResourceEvaluation({
    xAmzTarget: XAmzTargetStartResourceEvaluation.StarlingDoveServiceStartResourceEvaluation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartResourceEvaluation](src/models/xamz-target-start-resource-evaluation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.startResourceEvaluation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.StartResourceEvaluationError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.startResourceEvaluation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.StartResourceEvaluationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopConfigurationRecorder(request: AwsConfig.StopConfigurationRecorderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.StopConfigurationRecorderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops the customer managed configuration recorder. The customer managed configuration recorder will stop recording configuration changes for the resource types you have specified.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.stopConfigurationRecorder({
    xAmzTarget: XAmzTargetStopConfigurationRecorder.StarlingDoveServiceStopConfigurationRecorder,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.StopConfigurationRecorderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .stopConfigurationRecorder({
    xAmzTarget: XAmzTargetStopConfigurationRecorder.StarlingDoveServiceStopConfigurationRecorder,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopConfigurationRecorder](src/models/xamz-target-stop-configuration-recorder.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.stopConfigurationRecorder(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.StopConfigurationRecorderError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.stopConfigurationRecorder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.StopConfigurationRecorderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: AwsConfig.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates the specified tags to a resource with the specified ResourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. If existing tags are specified, however, then their values will be updated. When a resource is deleted, the tags associated with that resource are deleted as well.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.tagResource({ xAmzTarget: XAmzTargetTagResource.StarlingDoveServiceTagResource });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .tagResource({ xAmzTarget: XAmzTargetTagResource.StarlingDoveServiceTagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.tagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.TagResourceError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.TagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: AwsConfig.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsConfig.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes specified tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsConfig.untagResource({
    xAmzTarget: XAmzTargetUntagResource.StarlingDoveServiceUntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsConfig.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsConfig
  .untagResource({ xAmzTarget: XAmzTargetUntagResource.StarlingDoveServiceUntagResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsConfig.untagResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsConfig.UntagResourceError](src/resources/aws-config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsConfig.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsConfig.UntagResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ConnectorApi

> Source: [ConnectorApi](src/resources/connector-api.ts)

<details>
<summary><code>deleteConnector(request: ConnectorApi.DeleteConnectorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ConnectorApi.DeleteConnectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified connector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.connectorApi.deleteConnector({
    xAmzTarget: XAmzTargetAwsConfigConnectorApi.StarlingDoveServiceDeleteConnector,
  });
} catch (err) {
  // TODO: Handle 'err' of type ConnectorApi.DeleteConnectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectorApi
  .deleteConnector({ xAmzTarget: XAmzTargetAwsConfigConnectorApi.StarlingDoveServiceDeleteConnector })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsConfigConnectorApi](src/models/xamz-target-aws-config-connector-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectorApi.deleteConnector(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ConnectorApi.DeleteConnectorError](src/resources/connector-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectorApi.deleteConnector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ConnectorApi.DeleteConnectorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConnector(request: ConnectorApi.GetConnectorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ConnectorApi.GetConnectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details of the specified connector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.connectorApi.getConnector({
    xAmzTarget: XAmzTargetGetConnector.StarlingDoveServiceGetConnector,
  });
} catch (err) {
  // TODO: Handle 'err' of type ConnectorApi.GetConnectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectorApi
  .getConnector({ xAmzTarget: XAmzTargetGetConnector.StarlingDoveServiceGetConnector })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetConnector](src/models/xamz-target-get-connector.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectorApi.getConnector(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ConnectorApi.GetConnectorError](src/resources/connector-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectorApi.getConnector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ConnectorApi.GetConnectorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConnectors(request: ConnectorApi.ListConnectorsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ConnectorApi.ListConnectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of connectors depending on the filters you specify.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.connectorApi.listConnectors({
    xAmzTarget: XAmzTargetListConnectors.StarlingDoveServiceListConnectors,
  });
} catch (err) {
  // TODO: Handle 'err' of type ConnectorApi.ListConnectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectorApi
  .listConnectors({ xAmzTarget: XAmzTargetListConnectors.StarlingDoveServiceListConnectors })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListConnectors](src/models/xamz-target-list-connectors.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectorApi.listConnectors(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ConnectorApi.ListConnectorsError](src/resources/connector-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectorApi.listConnectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ConnectorApi.ListConnectorsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putConnector(request: ConnectorApi.PutConnectorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ConnectorApi.PutConnectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a connector that specifies the connection between a third-party cloud service provider and Config. A connector is required to create a service-linked configuration recorder for a third-party cloud service provider using the PutThirdPartyServiceLinkedConfigurationRecorder operation. This API creates a service-linked role AWSServiceRoleForConfigThirdParty in your account. The service-linked role is created only when the role does not exist in your account. Connectors cannot be updated To update the connector configuration, you must delete all associated configuration recorders, delete the connector, and recreate it with the updated configuration. Tags are added at creation and cannot be updated with this operation Use TagResource and UntagResource to update tags after creation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.connectorApi.putConnector({
    xAmzTarget: XAmzTargetPutConnector.StarlingDoveServicePutConnector,
  });
} catch (err) {
  // TODO: Handle 'err' of type ConnectorApi.PutConnectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectorApi
  .putConnector({ xAmzTarget: XAmzTargetPutConnector.StarlingDoveServicePutConnector })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutConnector](src/models/xamz-target-put-connector.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectorApi.putConnector(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ConnectorApi.PutConnectorError](src/resources/connector-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectorApi.putConnector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ConnectorApi.PutConnectorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>associateResourceTypes(request: Operations.AssociateResourceTypesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AssociateResourceTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds all resource types specified in the ResourceTypes list to the RecordingGroup of specified configuration recorder and includes those resource types when recording. For this operation, the specified configuration recorder must use a RecordingStrategy that is either INCLUSION_BY_RESOURCE_TYPES or EXCLUSION_BY_RESOURCE_TYPES.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.associateResourceTypes({
    xAmzTarget: XAmzTargetAssociateResourceTypes.StarlingDoveServiceAssociateResourceTypes,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssociateResourceTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .associateResourceTypes({
    xAmzTarget: XAmzTargetAssociateResourceTypes.StarlingDoveServiceAssociateResourceTypes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAssociateResourceTypes](src/models/xamz-target-associate-resource-types.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.associateResourceTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AssociateResourceTypesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.associateResourceTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AssociateResourceTypesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteServiceLinkedConfigurationRecorder(request: Operations.DeleteServiceLinkedConfigurationRecorderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeleteServiceLinkedConfigurationRecorderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing service-linked configuration recorder. This operation does not delete the configuration information that was previously recorded. You will be able to access the previously recorded information by using the GetResourceConfigHistory operation, but you will not be able to access this information in the Config console until you have created a new service-linked configuration recorder for the same service. The recording scope determines if you receive configuration items The recording scope is set by the service that is linked to the configuration recorder and determines whether you receive configuration items (CIs) in the delivery channel. If the recording scope is internal, you will not receive CIs in the delivery channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deleteServiceLinkedConfigurationRecorder({
    xAmzTarget:
      XAmzTargetDeleteServiceLinkedConfigurationRecorder.StarlingDoveServiceDeleteServiceLinkedConfigurationRecorder,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteServiceLinkedConfigurationRecorderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteServiceLinkedConfigurationRecorder({
    xAmzTarget:
      XAmzTargetDeleteServiceLinkedConfigurationRecorder.StarlingDoveServiceDeleteServiceLinkedConfigurationRecorder,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteServiceLinkedConfigurationRecorder](src/models/xamz-target-delete-service-linked-configuration-recorder.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteServiceLinkedConfigurationRecorder(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeleteServiceLinkedConfigurationRecorderError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteServiceLinkedConfigurationRecorder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeleteServiceLinkedConfigurationRecorderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deliverConfigSnapshot2(request: Operations.DeliverConfigSnapshot2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeliverConfigSnapshot2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Schedules delivery of a configuration snapshot to the Amazon S3 bucket in the specified delivery channel. After the delivery has started, Config sends the following notifications using an Amazon SNS topic that you have specified. Notification of the start of the delivery. Notification of the completion of the delivery, if the delivery was successfully completed. Notification of delivery failure, if the delivery failed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deliverConfigSnapshot2({
    xAmzTarget: XAmzTargetDeliverConfigSnapshot.StarlingDoveServiceDeliverConfigSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeliverConfigSnapshot2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deliverConfigSnapshot2({
    xAmzTarget: XAmzTargetDeliverConfigSnapshot.StarlingDoveServiceDeliverConfigSnapshot,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeliverConfigSnapshot](src/models/xamz-target-deliver-config-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deliverConfigSnapshot2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeliverConfigSnapshot2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deliverConfigSnapshot2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeliverConfigSnapshot2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateResourceTypes(request: Operations.DisassociateResourceTypesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DisassociateResourceTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes all resource types specified in the ResourceTypes list from the RecordingGroup of configuration recorder and excludes these resource types when recording. For this operation, the configuration recorder must use a RecordingStrategy that is either INCLUSION_BY_RESOURCE_TYPES or EXCLUSION_BY_RESOURCE_TYPES.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.disassociateResourceTypes({
    xAmzTarget: XAmzTargetDisassociateResourceTypes.StarlingDoveServiceDisassociateResourceTypes,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisassociateResourceTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .disassociateResourceTypes({
    xAmzTarget: XAmzTargetDisassociateResourceTypes.StarlingDoveServiceDisassociateResourceTypes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisassociateResourceTypes](src/models/xamz-target-disassociate-resource-types.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disassociateResourceTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DisassociateResourceTypesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disassociateResourceTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DisassociateResourceTypesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConfigurationRecorders(request: Operations.ListConfigurationRecordersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListConfigurationRecordersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of configuration recorders depending on the filters you specify.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listConfigurationRecorders({
    xAmzTarget: XAmzTargetListConfigurationRecorders.StarlingDoveServiceListConfigurationRecorders,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListConfigurationRecordersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listConfigurationRecorders({
    xAmzTarget: XAmzTargetListConfigurationRecorders.StarlingDoveServiceListConfigurationRecorders,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListConfigurationRecorders](src/models/xamz-target-list-configuration-recorders.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listConfigurationRecorders(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListConfigurationRecordersError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listConfigurationRecorders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListConfigurationRecordersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putServiceLinkedConfigurationRecorder(request: Operations.PutServiceLinkedConfigurationRecorderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutServiceLinkedConfigurationRecorderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a service-linked configuration recorder that is linked to a specific Amazon Web Services service based on the ServicePrincipal you specify. The configuration recorder's name, recordingGroup, recordingMode, and recordingScope is set by the service that is linked to the configuration recorder. For more information and a list of supported services/service principals, see Working with the Configuration Recorder in the Config Developer Guide. This API creates a service-linked role AWSServiceRoleForConfig in your account. The service-linked role is created only when the role does not exist in your account. The recording scope determines if you receive configuration items The recording scope is set by the service that is linked to the configuration recorder and determines whether you receive configuration items (CIs) in the delivery channel. If the recording scope is internal, you will not receive CIs in the delivery channel. Tags are added at creation and cannot be updated with this operation Use TagResource and UntagResource to update tags after creation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putServiceLinkedConfigurationRecorder({
    xAmzTarget:
      XAmzTargetPutServiceLinkedConfigurationRecorder.StarlingDoveServicePutServiceLinkedConfigurationRecorder,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutServiceLinkedConfigurationRecorderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putServiceLinkedConfigurationRecorder({
    xAmzTarget:
      XAmzTargetPutServiceLinkedConfigurationRecorder.StarlingDoveServicePutServiceLinkedConfigurationRecorder,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutServiceLinkedConfigurationRecorder](src/models/xamz-target-put-service-linked-configuration-recorder.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putServiceLinkedConfigurationRecorder(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutServiceLinkedConfigurationRecorderError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putServiceLinkedConfigurationRecorder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutServiceLinkedConfigurationRecorderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putThirdPartyServiceLinkedConfigurationRecorder(request: Operations.PutThirdPartyServiceLinkedConfigurationRecorderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutThirdPartyServiceLinkedConfigurationRecorderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates a service-linked configuration recorder that is linked to a third-party cloud service provider based on the ConnectorArn you specify. The configuration recorder's name, recordingGroup, recordingMode, and recordingScope is set by the service that is linked to the configuration recorder. If a service-linked configuration recorder already exists for the specified service principal and connector, calling this operation again updates the ScopeConfiguration. This operation can only be called by the Amazon Web Services service linked to the configuration recorder Customers cannot call this operation directly. Only the linked Amazon Web Services service can create or update the service-linked configuration recorder. Tags are added at creation and cannot be updated with this operation Use TagResource and UntagResource to update tags after creation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putThirdPartyServiceLinkedConfigurationRecorder({
    xAmzTarget:
      XAmzTargetPutThirdPartyServiceLinkedConfigurationRecorder.StarlingDoveServicePutThirdPartyServiceLinkedConfigurationRecorder,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutThirdPartyServiceLinkedConfigurationRecorderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putThirdPartyServiceLinkedConfigurationRecorder({
    xAmzTarget:
      XAmzTargetPutThirdPartyServiceLinkedConfigurationRecorder.StarlingDoveServicePutThirdPartyServiceLinkedConfigurationRecorder,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutThirdPartyServiceLinkedConfigurationRecorder](src/models/xamz-target-put-third-party-service-linked-configuration-recorder.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putThirdPartyServiceLinkedConfigurationRecorder(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutThirdPartyServiceLinkedConfigurationRecorderError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putThirdPartyServiceLinkedConfigurationRecorder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutThirdPartyServiceLinkedConfigurationRecorderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>selectAggregateResourceConfig2(request: Operations.SelectAggregateResourceConfig2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SelectAggregateResourceConfig2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts a structured query language (SQL) SELECT command and an aggregator to query configuration state of Amazon Web Services resources across multiple accounts and regions, performs the corresponding search, and returns resource configurations matching the properties. For more information about query components, see the Query Components section in the Config Developer Guide. If you run an aggregation query (i.e., using GROUP BY or using aggregate functions such as COUNT; e.g., SELECT resourceId, COUNT(*) WHERE resourceType = 'AWS::IAM::Role' GROUP BY resourceId) and do not specify the MaxResults or the Limit query parameters, the default page size is set to 500. If you run a non-aggregation query (i.e., not using GROUP BY or aggregate function; e.g., SELECT * WHERE resourceType = 'AWS::IAM::Role') and do not specify the MaxResults or the Limit query parameters, the default page size is set to 25.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.selectAggregateResourceConfig2({
    xAmzTarget: XAmzTargetSelectAggregateResourceConfig.StarlingDoveServiceSelectAggregateResourceConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SelectAggregateResourceConfig2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .selectAggregateResourceConfig2({
    xAmzTarget: XAmzTargetSelectAggregateResourceConfig.StarlingDoveServiceSelectAggregateResourceConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSelectAggregateResourceConfig](src/models/xamz-target-select-aggregate-resource-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.selectAggregateResourceConfig2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SelectAggregateResourceConfig2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.selectAggregateResourceConfig2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SelectAggregateResourceConfig2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>selectResourceConfig2(request: Operations.SelectResourceConfig2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SelectResourceConfig2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts a structured query language (SQL) SELECT command, performs the corresponding search, and returns resource configurations matching the properties. For more information about query components, see the Query Components section in the Config Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.selectResourceConfig2({
    xAmzTarget: XAmzTargetSelectResourceConfig.StarlingDoveServiceSelectResourceConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SelectResourceConfig2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .selectResourceConfig2({
    xAmzTarget: XAmzTargetSelectResourceConfig.StarlingDoveServiceSelectResourceConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSelectResourceConfig](src/models/xamz-target-select-resource-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.selectResourceConfig2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SelectResourceConfig2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.selectResourceConfig2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SelectResourceConfig2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonConfigError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

